import { useState } from 'react';
import { Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { dominioPermitido } from '../utils/dominio';

const abrirNoNavegador = (url) => Linking.openURL(url).catch(() => {});

export default function WebViewSegura({ url, dominios, javascript = false }) {
  const [endereco, setEndereco] = useState(url);

  const aoNavegar = (req) => {
    if (dominioPermitido(req.url, dominios)) return true;
    if (req.isTopFrame !== false) abrirNoNavegador(req.url);
    return false;
  };

  const aoAbrirJanela = ({ nativeEvent }) => {
    if (dominioPermitido(nativeEvent.targetUrl, dominios)) setEndereco(nativeEvent.targetUrl);
    else abrirNoNavegador(nativeEvent.targetUrl);
  };

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <WebView
        style={{ flex: 1 }}
        source={{ uri: endereco }}
        originWhitelist={dominios.flatMap((d) => [`https://${d}`, `https://*.${d}`])}
        onShouldStartLoadWithRequest={aoNavegar}
        onOpenWindow={aoAbrirJanela}
        javaScriptEnabled={javascript}
        javaScriptCanOpenWindowsAutomatically={false}
        allowFileAccess={false}
        mixedContentMode="never"
      />
    </SafeAreaView>
  );
}
