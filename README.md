# Atividade WebView segura

Atividade de PSA II sobre segurança em WebViews. O app abre três sites dentro de um menu lateral (Drawer do Expo Router) e cada um só navega dentro do próprio domínio.

Aluno: Douglas

## O app

| Página | Endereço | Domínio liberado | JavaScript |
|---|---|---|---|
| IFPR | https://www.ifpr.edu.br | ifpr.edu.br | ligado |
| React Native | https://reactnative.dev/docs/getting-started | reactnative.dev | ligado |
| Wikipédia | https://pt.wikipedia.org/wiki/WebView | wikipedia.org | desligado |

As três telas usam o mesmo componente, `src/components/WebViewSegura.js`. Ele recebe o endereço, a lista de domínios e se o JavaScript fica ligado. A WebView ocupa a tela toda abaixo do cabeçalho do menu, e o `SafeAreaView` só segura a parte de baixo pra página não ficar atrás da barra de navegação do Android.

Antes de decidir, olhei o HTML de cada site pra ver do que ele depende. A Wikipédia é MediaWiki e entrega o artigo pronto em HTML, então funciona sem script nenhum. O portal do IFPR é WordPress com o tema do gov.br e usa jQuery pros menus, pro slider de notícias e pro aviso de cookies. O site do React Native é Docusaurus, e sem JS o menu lateral no celular e a busca param. O motivo de cada um está comentado no arquivo da tela, como o enunciado pede.

## Pesquisa

### 1. Atributos de segurança

`originWhitelist` é a lista de origens que a WebView pode abrir. O padrão é `http://*` e `https://*`, ou seja, qualquer site. A comparação é feita só com a origem (esquema e domínio), não com o caminho. Se o destino não estiver na lista, a WebView não abre e manda o link pro sistema. Aqui a lista é montada a partir dos domínios de cada tela, com `https://dominio` e `https://*.dominio`.

`javaScriptEnabled` liga ou desliga os scripts da página. O padrão é `true`.

`mixedContentMode` (Android) define se uma página https pode carregar coisas por http. O padrão já é `never`, mas deixei escrito no código pra ficar claro.

`allowFileAccess` (Android) libera acesso a arquivos do aparelho por `file://`. O padrão é `false` e também deixei explícito.

`javaScriptCanOpenWindowsAutomatically` impede que um script abra janela nova sozinho, sem o usuário tocar em nada.

`setSupportMultipleWindows` (Android) eu não mexi, e foi de propósito. A primeira ideia foi colocar `false`, mas a documentação avisa que isso deixa o app exposto a uma falha conhecida (CVE-2020-6506), em que um iframe malicioso consegue sair pra página principal. Então ficou o padrão (`true`) e os links que abrem janela nova passam pelo `onOpenWindow`, que aplica a mesma regra de domínio.

### 2. Interceptação de rotas

Quem faz o controle é o `onShouldStartLoadWithRequest`. Ele é chamado antes de cada navegação, recebe a URL de destino e outras informações (como `isTopFrame`), e a WebView só carrega se a função devolver `true`.

A conferência fica em `src/utils/dominio.js`. Ela usa `new URL()` e compara o `hostname` exatamente com o domínio ou com `.dominio` no final. Não dá pra usar um `includes('ifpr.edu.br')`, porque aí `ifpr.edu.br.golpe.com` passaria. Também só aceita `https`.

Quando o link é pra fora:

- se a navegação é da página principal, ela é bloqueada e o link abre no navegador do celular com `Linking.openURL`;
- se vem de um iframe (propaganda, vídeo incorporado), só bloqueia. Senão o navegador abriria sozinho sem a pessoa ter tocado em nada.

Links com `target="_blank"` não passam pelo `onShouldStartLoadWithRequest`, e sim pelo `onOpenWindow`. Lá a regra é a mesma: se for do domínio abre no app, se não for vai pro navegador.

### 3. Execução de scripts dentro do app

Tem duas coisas diferentes aqui. A primeira são os scripts da própria página, que se controlam com o `javaScriptEnabled`. A segunda são scripts que o app coloca na página: `injectedJavaScript`, `injectedJavaScriptBeforeContentLoaded` e o método `injectJavaScript()`. Junto com isso existe a ponte de mensagens, em que a página chama `window.ReactNativeWebView.postMessage()` e o app recebe no `onMessage`.

Este projeto não injeta nada e não tem `onMessage`, então a página não tem como mandar nada pro app. Se um dia precisar dessa ponte, o certo é conferir `event.nativeEvent.url` antes de confiar na mensagem, porque qualquer página que abrir ali dentro consegue chamar o `postMessage`.

### 4. Riscos

Deixar uma WebView abrir qualquer coisa traz alguns problemas:

- Phishing: dentro do app não aparece barra de endereço, então uma página falsa de login fica igualzinha à verdadeira e a pessoa não tem como desconfiar.
- Redirecionamento: um link ou redirect leva o usuário pra outro site e ele continua achando que está no app.
- Ponte com o app: se existe `onMessage` e qualquer página pode abrir, um site malicioso manda mensagens como se fosse o site confiável.
- Arquivos locais: com acesso a `file://` liberado, um script consegue ler arquivos do próprio app.
- Conteúdo misto: se a página https carrega script por http, alguém na mesma rede (Wi-Fi público, por exemplo) troca esse script no caminho.
- Iframes: conteúdo de terceiros dentro da página tentando navegar ou abrir janelas, como no caso do CVE-2020-6506.

O OWASP trata disso no controle MASVS-PLATFORM-2, que pede que o app use WebViews de forma segura.

## Como rodar

Precisa do Node.js 22 ou mais novo e do Expo Go (SDK 58) no celular.

```bash
npm install
npx expo start
```

Depois é só ler o QR code com o Expo Go. O `react-native-webview` já vem no Expo Go, não precisa de build.

## Testes

```bash
npm test
```

Testa a função que decide se um link é do domínio liberado: subdomínios, sites com nome parecido, http, `mailto:` e URL inválida.

## Documentação consultada

- react-native-webview, referência das propriedades: https://github.com/react-native-webview/react-native-webview/blob/master/docs/Reference.md
- react-native-webview, guia de uso: https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md
- Expo, WebView no SDK 58: https://docs.expo.dev/versions/v58.0.0/sdk/webview/
- Expo Router, Drawer: https://docs.expo.dev/router/advanced/drawer/
- OWASP MASVS-PLATFORM-2: https://mas.owasp.org/MASVS/controls/MASVS-PLATFORM-2/
- Android Developers, WebView: https://developer.android.com/develop/ui/views/layout/webapps/webview
- MDN, objeto URL: https://developer.mozilla.org/pt-BR/docs/Web/API/URL
- Falha do setSupportMultipleWindows (CVE-2020-6506): https://alesandroortiz.com/articles/uxss-android-webview-cve-2020-6506/
