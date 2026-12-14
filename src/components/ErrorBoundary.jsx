import { Component, useEffect } from "react";
import { useLocation } from "react-router";
import { BtnGlass } from "@/components/BtnGlass";
import { FlashlightPage } from "@/components/FlashlightPage";
import { useLanguage } from "@/hook/useContextProvider";
import { BASE_URL } from "@/services/routes/paths";

// También atrapa los chunks que no se pueden descargar después de un deploy.
class Boundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  componentDidUpdate(prevProps) {
    // al cambiar de página se vuelve a intentar
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) this.setState({ error: null });
  }

  render() {
    return this.state.error ? <ErrorFallback /> : this.props.children;
  }
}

// No es lazy: si falló la descarga de un chunk, esta pantalla tampoco bajaría.
const ErrorFallback = () => {
  const { texts } = useLanguage();
  const t = texts.errorBoundary;
  useEffect(() => {
    document.title = `${t.title} · Sebastián Siman`;
  }, [t.title]);
  return (
    <FlashlightPage code={t.code} title={t.title} text={t.text} role="alert">
      <BtnGlass fn={() => window.location.reload()} $notfound>
        {t.reload}
      </BtnGlass>
      <BtnGlass to={BASE_URL} $notfound>
        {texts.buttonError}
      </BtnGlass>
    </FlashlightPage>
  );
};

export const ErrorBoundary = ({ children }) => {
  const { pathname } = useLocation();
  return <Boundary resetKey={pathname}>{children}</Boundary>;
};
