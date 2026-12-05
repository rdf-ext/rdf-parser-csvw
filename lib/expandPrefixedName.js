const prefixes = new Map([
  ['cc', 'http://creativecommons.org/ns#'],
  ['csvw', 'http://www.w3.org/ns/csvw#'],
  ['ctag', 'http://commontag.org/ns#'],
  ['dc', 'http://purl.org/dc/terms/'],
  ['dc11', 'http://purl.org/dc/elements/1.1/'],
  ['dcat', 'http://www.w3.org/ns/dcat#'],
  ['dcterms', 'http://purl.org/dc/terms/'],
  ['dctypes', 'http://purl.org/dc/dcmitype/'],
  ['foaf', 'http://xmlns.com/foaf/0.1/'],
  ['gr', 'http://purl.org/goodrelations/v1#'],
  ['grddl', 'http://www.w3.org/2003/g/data-view#'],
  ['ical', 'http://www.w3.org/2002/12/cal/icaltzd#'],
  ['ma', 'http://www.w3.org/ns/ma-ont#'],
  ['oa', 'http://www.w3.org/ns/oa#'],
  ['og', 'http://ogp.me/ns#'],
  ['org', 'http://www.w3.org/ns/org#'],
  ['owl', 'http://www.w3.org/2002/07/owl#'],
  ['prov', 'http://www.w3.org/ns/prov#'],
  ['qb', 'http://purl.org/linked-data/cube#'],
  ['rdf', 'http://www.w3.org/1999/02/22-rdf-syntax-ns#'],
  ['rdfa', 'http://www.w3.org/ns/rdfa#'],
  ['rdfs', 'http://www.w3.org/2000/01/rdf-schema#'],
  ['rev', 'http://purl.org/stuff/rev#'],
  ['rif', 'http://www.w3.org/2007/rif#'],
  ['rr', 'http://www.w3.org/ns/r2rml#'],
  ['schema', 'http://schema.org/'],
  ['sd', 'http://www.w3.org/ns/sparql-service-description#'],
  ['sioc', 'http://rdfs.org/sioc/ns#'],
  ['skos', 'http://www.w3.org/2004/02/skos/core#'],
  ['skosxl', 'http://www.w3.org/2008/05/skos-xl#'],
  ['v', 'http://rdf.data-vocabulary.org/#'],
  ['vcard', 'http://www.w3.org/2006/vcard/ns#'],
  ['void', 'http://rdfs.org/ns/void#'],
  ['wdr', 'http://www.w3.org/2007/05/powder#'],
  ['wrds', 'http://www.w3.org/2007/05/powder-s#'],
  ['xhv', 'http://www.w3.org/1999/xhtml/vocab#'],
  ['xsd', 'http://www.w3.org/2001/XMLSchema#']
])

function expandPrefixedName (iri) {
  const separator = iri.indexOf(':')

  if (separator === -1) {
    return iri
  }

  const namespace = prefixes.get(iri.slice(0, separator))

  if (!namespace) {
    return iri
  }

  return namespace + iri.slice(separator + 1)
}

export default expandPrefixedName
