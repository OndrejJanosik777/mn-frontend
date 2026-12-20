const { createElement: h } = require('react');
const { Html, Body, Heading, Text, Button } = require('react-email');

// Node renders this component directly, without a JSX compiler.
function Email({ name, email, message }) {
  return h(Html, { lang: 'de' },
    h(Body, { style: { fontFamily: 'Arial, sans-serif', color: '#234524' } },
      h(Heading, null, 'Kontaktanfrage · Medicina Naturalis'),
      h(Text, null, name, ' · ', email),
      h(Text, { style: { whiteSpace: 'pre-wrap' } }, message),
      h(Button, { href: 'mailto:' + email }, 'Antworten')
    )
  );
}

module.exports = { Email };
