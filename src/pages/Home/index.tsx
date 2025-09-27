import { memo } from "react";
import HelmetContainer from "@HOC/HelmetContainer";
import Banner from "../../features/Home/Banner";
import { useHome } from "@features/Home/hooks/useHome";
import PlaceholderPages from "@HOC/PlaceholderPages";
import Categories from "@features/Home/Categories";
import { HomeContext } from "@features/Home/hooks/useHomeContext";
import CitiesSlider from "@features/Home/CitiesSlider";

const Home: React.FC = memo(() => {
  const { data: home, isLoading, error } = useHome();

  return (
    <HelmetContainer title={"الصفحة الرئيسية"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <HomeContext.Provider value={{ home }}>
          <div className="flex flex-col gap-[10dvh]  w-full h-full">
            <Banner />
            <Categories />
            <CitiesSlider />
          </div>
        </HomeContext.Provider>
      </PlaceholderPages>
    </HelmetContainer>
  );
});

Home.displayName = "Home";

export default Home;
