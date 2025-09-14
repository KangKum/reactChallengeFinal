import { fetchDataTvAiringToday } from "../../api";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { IData } from "../../api";
import { useSetAtom } from "jotai";
import { isBigPictureOpen, bigPictureUrl } from "../../Atom";
import { useNavigate } from "react-router-dom";

const boxVariants = {
  initial: { scale: 1 },
  hover: (custom: number) => ({
    scale: 1.1,
    y: -20,
    x: custom % 6 === 0 ? 20 : custom % 6 === 5 ? -20 : 0,
    zIndex: 50,
    transition: { delay: 0.3 },
  }),
};
const spanVariants = {
  initial: { opacity: 0 },
  hover: { opacity: 1, transition: { delay: 0.3 } },
};
const row = "1";

const TvSliderAiringToday = () => {
  const { data } = useQuery<IData>({
    queryKey: ["tvAiringToday"],
    queryFn: fetchDataTvAiringToday,
  });
  const setIsBigPicture = useSetAtom(isBigPictureOpen);
  const setBigPictureUrlState = useSetAtom(bigPictureUrl);
  const [movieSliderIdx, setMovieSliderIdx] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const handleNext = () => {
    if (isSliding) return; // 애니메이션 중이면 클릭 무시
    setIsSliding(true);
    if (movieSliderIdx + 6 >= (data?.results.length || 0)) {
      setMovieSliderIdx(0);
    } else {
      setMovieSliderIdx((prev) => prev + 6);
    }
  };
  const navigate = useNavigate();

  return (
    <div className="sliderContainer bg-black w-[100vw] h-[170px] absolute top-170 flex flex-col overflow-hidden">
      <span className="text-white w-full h-[3vh] pl-3 cursor-pointer" onClick={handleNext}>
        Airing Today
      </span>
      <AnimatePresence>
        <motion.div
          onAnimationComplete={() => setIsSliding(false)}
          className="slider flex gap-1 w-[100%] h-[170px] absolute top-6"
          key={movieSliderIdx}
          initial={{ x: 1540, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -1540, opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {data?.results
            .slice(1)
            .slice(movieSliderIdx, movieSliderIdx + 6)
            .map((movie, idx) => {
              return (
                <motion.div
                  key={movie.id}
                  onClick={() => {
                    navigate(`/tv/${movie.id}`, { state: { info: movie } });
                    setIsBigPicture(movie.id + row);
                    setBigPictureUrlState(`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`);
                  }}
                  variants={boxVariants}
                  custom={idx}
                  layoutId={movie.id + row}
                  initial="initial"
                  whileHover="hover"
                  transition={{ type: "tween" }}
                  className="w-1/6 h-full bg-contain bg-center bg-no-repeat relative"
                  style={{
                    backgroundImage: `url(https://image.tmdb.org/t/p/original/${movie.backdrop_path})`,
                  }}
                >
                  <motion.span
                    className="text-white text-sm w-full h-10 bg-gray-800 absolute bottom-0 flex justify-center items-center"
                    variants={spanVariants}
                  >
                    {movie.name}
                  </motion.span>
                </motion.div>
              );
            })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default TvSliderAiringToday;
