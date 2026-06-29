import React from 'react';
import {useLottie} from "lottie-react";

import lazyloader from './assets/LazyLoader.json';

const Loading = () => {
  const option={
    animationData:lazyloader,
    loop:true,
     autoplay:true,
  }
  const{View}=useLottie(option);
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white">
      <div className="flex items-center justify-center w-full h-full">
        <div className="w-100 h-100 sm:w-300 sm:h-300">
          {View}
        </div>
      </div>
    </div>
  );
}

export default Loading;
