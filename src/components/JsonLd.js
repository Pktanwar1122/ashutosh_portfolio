// structured data so search engines understand who the site is about
function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // json-ld must be raw json; content comes from our own config, never user input
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export default JsonLd;
