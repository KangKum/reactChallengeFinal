import Header from "./Header";
import SliderNowPlaying from "./sliders/SliderNowPlaying";
import SliderPopular from "./sliders/SliderPopular";
import SliderTopRated from "./sliders/SliderTopRated";
import SliderUpcoming from "./sliders/SliderUpcoming";
import { fetchDataNowPlaying } from "../api";
import { useQuery } from "@tanstack/react-query";
import type { IData } from "../api";
import { motion } from "framer-motion";
import { isBigPictureOpen, bigPictureUrl } from "../Atom";
import { useAtom } from "jotai";
import { useNavigate, useLocation } from "react-router-dom";

const Home = () => {
  const { data } = useQuery<IData>({
    queryKey: ["moviesBigPicture"],
    queryFn: fetchDataNowPlaying,
  });
  const [isBigPicture, setIsBigPicture] = useAtom(isBigPictureOpen);
  const [bigPictureUrlState] = useAtom(bigPictureUrl);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="container h-[188vh] w-[100%] overflow-hidden">
      <Header />
      <div className="content h-full w-full bg-black relative">
        <div
          className="mainContent bg-white w-[96vw] h-[100vh] bg-black flex flex-col mx-auto bg-center relative"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.0), rgba(0,0,0,0.7)), url(https://image.tmdb.org/t/p/original/${data?.results[0].backdrop_path})`,
          }}
        >
          <h1 className="text-white text-5xl font-bold absolute top-100">{data?.results[0].title}</h1>
          <span className="text-white text-sm absolute top-120 w-250">{data?.results[0].overview}</span>
        </div>

        {isBigPicture && (
          <div
            className={`overlay fixed top-0 left-0 z-50 w-[100vw] h-[100vh] bg-black/70`}
            onClick={() => {
              navigate(`/`);
              setIsBigPicture(null);
            }}
          >
            <motion.div
              layoutId={isBigPicture}
              style={{ backgroundImage: `url(${bigPictureUrlState})` }}
              onClick={(e) => e.stopPropagation()}
              className={`bigPicture fixed top-20 left-70 w-[60vw] h-[70vh] bg-contain bg-center bg-no-repeat flex justify-center items-center`}
            >
              <div className="w-full h-1/2 bg-gray-600/70 absolute bottom-0 flex flex-col">
                <span className="text-white">{location.state?.info?.title || location.state?.info?.name}</span>
                <br />
                <span className="text-white">{location.state?.info?.release_date}</span>
                <br />
                <span className="text-white">{location.state?.info?.overview}</span>
                <br />
                <button className="border rounded bg-gray-700 text-white">Lack of Time</button>
              </div>
            </motion.div>
          </div>
        )}

        <SliderNowPlaying />
        <SliderTopRated />
        <SliderPopular />
        <SliderUpcoming />
      </div>
    </div>
  );
};
export default Home;
