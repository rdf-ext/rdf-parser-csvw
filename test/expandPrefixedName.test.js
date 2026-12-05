import { strictEqual } from 'node:assert'
import { describe, it } from 'mocha'
import expandPrefixedName from '../lib/expandPrefixedName.js'

describe('expandPrefixedName', () => {
  it('should be a function', () => {
    strictEqual(typeof expandPrefixedName, 'function')
  })

  it('should expand a prefixed name with a prefix from the CSVW initial context', () => {
    strictEqual(expandPrefixedName('schema:name'), 'http://schema.org/name')
    strictEqual(expandPrefixedName('rdf:type'), 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type')
  })

  it('should keep a prefixed name with an unknown prefix', () => {
    strictEqual(expandPrefixedName('nonexistingprefix:name'), 'nonexistingprefix:name')
  })

  it('should keep an IRI', () => {
    strictEqual(expandPrefixedName('http://example.org/name'), 'http://example.org/name')
  })

  it('should keep a string without colon', () => {
    strictEqual(expandPrefixedName('name'), 'name')
  })
})
