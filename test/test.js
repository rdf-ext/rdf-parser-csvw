import { deepStrictEqual, rejects } from 'node:assert'
import { describe, it } from 'mocha'
import rdf from 'rdf-ext'
import { PassThrough, Readable } from 'readable-stream'
import chunks from 'stream-chunks/chunks.js'
import CsvwParser from '../index.js'

describe('rdf-parser-csv', () => {
  it('should handle errors', async () => {
    const input = new PassThrough()
    const parser = new CsvwParser()

    input.write('kzy1,key2\n')
    input.write('value1_1;value2_1\n')
    input.write('value1_2,value2_2\n')
    input.end()

    const result = parser.import(input)

    await rejects(async () => {
      await chunks(result)
    })
  })

  it('should use a string as datatype value for derived datatypes', async () => {
    const metadata = await rdf.io.dataset.fromText('text/turtle', `
      @prefix csvw: <http://www.w3.org/ns/csvw#> .

      [] csvw:tableSchema [
        csvw:column (
          [ csvw:title "base" ; csvw:datatype [ csvw:base "integer" ] ]
          [ csvw:title "format" ; csvw:datatype [ csvw:format "[a-z]+" ] ]
        )
      ] .
    `)
    const parser = new CsvwParser({ baseIRI: 'http://example.org/', metadata })
    const quads = await chunks(parser.import(Readable.from(['base,format\n1,abc\n'])))
    const datatypes = ['base', 'format'].map(name => {
      return quads.find(quad => quad.predicate.value === `http://example.org/#${name}`).object.datatype.value
    })

    deepStrictEqual(datatypes, [
      'http://www.w3.org/2001/XMLSchema#integer',
      'http://www.w3.org/2001/XMLSchema#string'
    ])
  })

  it('should expand prefixed names in aboutUrl, propertyUrl and valueUrl', async () => {
    const metadata = await rdf.io.dataset.fromText('text/turtle', `
      @prefix csvw: <http://www.w3.org/ns/csvw#> .

      [] csvw:tableSchema [
        csvw:aboutUrl "schema:{id}" ;
        csvw:column (
          [ csvw:title "id" ; csvw:suppressOutput "true" ]
          [ csvw:title "name" ; csvw:propertyUrl "schema:name" ]
          [ csvw:title "type" ; csvw:propertyUrl "rdf:type" ; csvw:valueUrl "schema:{type}" ]
          [ csvw:title "knows" ; csvw:aboutUrl "foaf:{id}" ; csvw:propertyUrl "foaf:knows" ]
        )
      ] .
    `)
    const parser = new CsvwParser({ baseIRI: 'http://example.org/', metadata })
    const quads = await chunks(parser.import(Readable.from(['id,name,type,knows\n1,Alice,Person,Bob\n'])))
    const actual = quads
      .filter(quad => quad.subject.termType === 'NamedNode')
      .map(quad => [quad.subject.value, quad.predicate.value, quad.object.value])

    deepStrictEqual(actual, [
      ['http://schema.org/1', 'http://schema.org/name', 'Alice'],
      ['http://schema.org/1', 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type', 'http://schema.org/Person'],
      ['http://xmlns.com/foaf/0.1/1', 'http://xmlns.com/foaf/0.1/knows', 'Bob']
    ])
  })
})
