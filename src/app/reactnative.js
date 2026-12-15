import WebViewSegura from '../components/WebViewSegura';

export default function ReactNative() {
  return (
    <WebViewSegura
      url="https://reactnative.dev/docs/getting-started"
      dominios={['reactnative.dev']}
      // site feito em Docusaurus: o menu lateral no celular e a busca só funcionam com JS
      javascript
    />
  );
}
