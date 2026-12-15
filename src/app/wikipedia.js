import WebViewSegura from '../components/WebViewSegura';

export default function Wikipedia() {
  return <WebViewSegura url="https://pt.wikipedia.org/wiki/WebView" dominios={['wikipedia.org']} />;
}
