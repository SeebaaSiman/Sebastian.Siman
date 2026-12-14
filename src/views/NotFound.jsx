import { BtnGlass } from "@/components/BtnGlass";
import { FlashlightPage } from "@/components/FlashlightPage";
import { useLanguage } from "@/hook/useContextProvider";
import { BASE_URL } from "@/services/routes/paths";

const NotFound = () => {
  const { texts } = useLanguage();

  return (
    <FlashlightPage code="404" title={texts.titleError} text={texts.subtitleError}>
      <BtnGlass to={BASE_URL} $notfound>
        {texts.buttonError}
      </BtnGlass>
      <BtnGlass to={`${BASE_URL}projects`} $notfound>
        {texts.buttonErrorProjects}
      </BtnGlass>
    </FlashlightPage>
  );
};
export default NotFound;
