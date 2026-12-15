import WebViewSegura from '../components/WebViewSegura';

export default function IFPR() {
  return (
    <WebViewSegura
      url="https://www.ifpr.edu.br"
      dominios={['ifpr.edu.br']}
      // o portal é WordPress com tema do gov.br: menus que abrem e fecham, slider de notícias e aviso de cookies (LGPD) usam jQuery
      javascript
    />
  );
}
