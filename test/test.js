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
})
