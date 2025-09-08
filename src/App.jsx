import React, { useState } from 'react';
import './App.css';
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPlay,
  faXmark,
  faCheck,
  faHandHoldingHeart,
  faGraduationCap,
  faUpload,
  faMoneyBill,
} from '@fortawesome/free-solid-svg-icons';

function About() {
  const [objectives, setObjectives] = useState(0);
  const [iepBtn, setIepBtn] = useState(0);

  const contents = [
    {
      text: 'শিক্ষা',
      icon: faGraduationCap,
    },
    {
      text: 'দাওয়াহ',
      icon: faUpload,
    },
    {
      text: 'সেবা',
      icon: faHandHoldingHeart,
    },
  ];
  const iepContents = [
    {
      text: 'আয়ের উৎস',
      icon: faMoneyBill,
    },
    {
      text: 'সেবামূলক ব্যয়',
      icon: faMoneyBill,
    },
    {
      text: 'ব্যবস্থাপনা ব্যয়',
      icon: faMoneyBill,
    },
  ];

  const [playBtn, setPlayBtn] = useState(false);
  return (
    <div>
      <section className="h-[360px]">
        <div
          className="relative bg-cover bg-center h-full flex items-center justify-center"
          style={{ backgroundImage: "url('/images/hero-img.jpg')" }}
        >
          <div className="absolute inset-0 bg-green/50"></div>
          <h1 className="absolute bottom-30 text-white text-3xl font-bold">
            আমাদের সম্পর্কে
          </h1>
        </div>
      </section>
      <section className="h-[300px] w-full flex items-center justify-center ">
        <div className="w-300  grid md:grid-cols-2 grid-cols-1 mt-60">
          <div
            className="relative p-3 cursor-pointer"
            onClick={() => {
              setPlayBtn(true);
            }}
          >
            <img
              src="/images/thumbnail.jpg"
              alt="Demo Thumbnail"
              className="rounded-2xl"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="w-16 h-16 bg-rose-700 rounded-full flex items-center justify-center text-white text-3xl shadow-xl ">
                  <FontAwesomeIcon icon={faPlay} />
                </div>
                <span className="absolute inset-0 rounded-full bg-white opacity-50 animate-[ping_2s_ease-in-out_infinite]"></span>
              </div>
            </div>
          </div>
          {playBtn && (
            <div
              className="fixed inset-0 bg-[rgba(0,0,0,0.5)] flex items-center justify-center z-50"
              onClick={() => setPlayBtn(false)}
            >
              <div
                className="relative w-[80%] md:w-[40%] aspect-video bg-black rounded-4xl shadow-lg"
                onClick={() => {
                  setPlayBtn(true);
                }}
              >
                <button
                  onClick={() => setPlayBtn(false)}
                  className="absolute -top-10 right-0 text-white text-3xl"
                >
                  <FontAwesomeIcon
                    icon={faXmark}
                    className="hover:text-red-500 cursor-pointer"
                  />
                </button>
                <iframe
                  className="w-full h-full rounded-xl"
                  src="https://www.youtube.com/embed/Bt3Tj88yvRk?autoplay=1"
                  frameborder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}
          <div className="p-10">
            <p className="text-base text-emerald-950">
              আস-সুন্নাহ ফাউন্ডেশন শিক্ষা, দাওয়াহ ও পূর্ণত মানবকল্যাণে নিবেদিত
              একটি অরাজনৈতিক ও অলাভজনক সেবামূলক সরকার নিবন্ধিত প্রতিষ্ঠান। যার
              নিবন্ধন নম্বর: এস-১৩১১১/২০১৯। ২০১৭ সালে শায়খ আহমাদুল্লাহ এটি
              প্রতিষ্ঠা করেন। তিনি প্রতিষ্ঠানটির চেয়ারম্যান হিসেবে প্রত্যক্ষভাবে
              পরিচালনা করছেন। এই প্রতিষ্ঠান মানবতার শিক্ষক, মানুষের মুক্তি ও
              শান্তির দূত, মানবসেবার আদর্শ, মহানবী মুহাম্মাদ (সাল্লাল্লাহু
              আলাইহি ওয়া সাল্লাম)-এর পদাঙ্ক অনুসরণ করে আর্তমানবতার সেবা,
              সমাজ-সংস্কার, মহোত্তম নীতিচেতনার সঞ্চার, পরিচ্ছন্ন মানসিকতা গঠনে
              নিরন্তর নানা কর্মসূচি পালন, সর্বোপরি একটি আদর্শ কল্যাণসমাজ
              বিনির্মাণে যথাশক্তি প্রচেষ্টা চালিয়ে যাচ্ছে। কুরআন ও সুন্নাহ
              ভিত্তিক জীবন ও সমাজ গঠন করা এবং বিশুদ্ধ ইলমের প্রচার ও বিস্তার
              আস-সুন্নাহ ফাউন্ডেশনের অন্যতম লক্ষ্য। সালাফে সালিহীনের পথ ধরে
              কুরআন ও সুন্নাহ ভিত্তিক মধ্যমপন্থা অবলম্বন করা আমাদের নীতি।
            </p>
          </div>
        </div>
      </section>
      <section className="w-full mt-55 flex items-center justify-center mb-10">
        <div className="w-300 ">
          <div className="text-center mb-15">
            <h1 className="text-emerald-950 text-3xl font-bold">
              নীতি ও আদর্শ
            </h1>
          </div>
          <div className="rounded-2xl bg-[rgba(178,221,200,0.2)] p-8">
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                পবিত্র কুরআন ও আল্লাহর রাসূল মুহাম্মাদ (সাল্লাল্লাহু আলাইহি ওয়া
                সাল্লাম)-এর সুন্নাহ তথা কর্মনীতিই আস-সুন্নাহ ফাউন্ডেশনের মূল
                আদর্শ।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                ইসলামের প্রাথমিক যুগের শ্রেষ্ঠ মুসলিমদের অনুসৃত পদ্ধতির আলোকে
                কুরআন ও সুন্নাহভিত্তিক মধ্যমপন্থা অবলম্বন করা আমাদের নীতি।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                উম্মাহর ঐক্য, সংহতি ও পারস্পরিক ভ্রাতৃত্বের নীতি মেনে চলা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                সৎকাজে উৎসাহ দান ও অসৎকাজ থেকে বিরত রাখার মাধ্যমে সামাজিক ও
                ধর্মীয় মূল্যবোধ সংহতকরণ এবং মানবিক চেতনার জাগরণ।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                ইসলামী দাওয়াহ এবং কার্যক্রমের ক্ষেত্রে উগ্রতা বা কঠোরতা পরিহার
                করে উদারতা ও সহনশীলতার নীতি অবলম্বন করা এবং দাওয়াহ ও অন্যান্য
                কার্যক্রম পরিচালনায় প্রজ্ঞা, বিচক্ষণতা এবং পরিস্থিতি বিবেচনা
                করে সিদ্ধান্ত গ্রহণ করা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                আল্লাহর সৃষ্টির প্রতি সহানুভূতিশীল হওয়া এবং মানুষের কল্যাণে কাজ
                করাকে আল্লাহর সন্তুষ্টির মাধ্যম হিসেবে দেখা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                ধর্ম, বর্ণ, গোত্র নির্বিশেষে সকল মানুষের জন্য দাওয়াহ ও সেবামূলক
                কার্যক্রম পরিচালনা করা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                জনগণের প্রদত্ত দান অর্থ ও সম্পদকে আল্লাহ তাআলার পক্ষ থেকে আমানত
                হিসেবে গণ্য করা এবং এর যথাযথ ব্যবহার নিশ্চিত করা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                সংগৃহীত তহবিল এবং ব্যয়ের প্রতিটি হিসাবের ক্ষেত্রে স্বচ্ছতা
                নিশ্চিত করা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                পরিচালনা পর্ষদ এবং কর্মীদের সকল কাজের জবাবদিহিতা নিশ্চিত করা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                প্রতিষ্ঠানের অভ্যন্তরীণ ও বাহ্যিক নিরীক্ষণের ব্যবস্থা রাখা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                প্রতিষ্ঠানের সকল স্তরের কর্মীদের মধ্যে সর্বোচ্চ সততা ও নৈতিকতার
                মান বজায় রাখা। কোনো প্রকার দুর্নীতি বা অনিয়মকে প্রশ্রয় না
                দেওয়া।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                সকল ক্ষেত্রে পেশাদারিত্ব নিশ্চিত করা; শিক্ষা, দাওয়াহ ও সেবামূলক
                কার্যক্রমে গুণগত মান বজায় রাখা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                রাজনৈতিক কর্ম ও অবস্থান গ্রহণ থেকে বিরত থাকা এবং যে কোনো
                রাজনৈতিক দল-উপদল বা গোষ্ঠীর প্রভাবমুক্ত থেকে নিরপেক্ষভাবে কাজ
                করা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                দক্ষ ও যোগ্য কর্মী নিয়োগ করা এবং তাদের নিয়মিত প্রশিক্ষণের
                মাধ্যমে কর্মদক্ষতা বৃদ্ধি করা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                সেবা কার্যক্রমের ক্ষেত্রে দরিদ্র, অসহায়, এতিম, বিধবা এবং
                দুর্যোগ কবলিত মানুষকে অগ্রাধিকার দেওয়া।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                দারিদ্র্য বিমোচন, শিক্ষা বিস্তার, স্বাস্থ্যসেবা ও কর্মমুখী
                প্রশিক্ষণের মাধ্যমে কর্মসংস্থানের সুযোগ সৃষ্টিকে মানবিক দায়িত্ব
                হিসেবে বিবেচনা করা।
              </p>
            </div>
            <div className="flex items-center mb-3 mt-2">
              <FontAwesomeIcon
                icon={faCheck}
                className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
              />
              <p className="emerald-950 font-semibold text-sm">
                সাময়িক সহযোগিতার তুলনায় স্থায়ী দারিদ্র্য বিমোচন ও টেকসই উন্নয়ন
                আমাদের নীতি।
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full h-auto flex justify-center mt-30">
        <div>
          <div className="text-center font-bold text-3xl mb-15">
            লক্ষ্য-উদ্দেশ্য
          </div>
          <div className="w-300 relative flex justify-center border border-[rgba(0,0,0,0.1)] rounded-2xl">
            <div className="w-[800px] h-[78px] grid grid-cols-1 md:grid-cols-3 border border-[rgba(0,0,0,0.1)] rounded-xl p-5 absolute -top-10 bg-white cursor-pointer">
              {contents.map((btn, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setObjectives(index);
                  }}
                  className={`rounded-xl p-2 cursor-pointer -m-2 transition duration-200 ${
                    objectives === index ? 'bg-emerald-100' : ''
                  }`}
                >
                  <FontAwesomeIcon
                    icon={btn.icon}
                    className="mr-2 text-green-500"
                  />
                  {btn.text}
                </button>
              ))}
            </div>
            <div className="w-300 mt-10 mb-10">
              {objectives === 0 && (
                <div className="p-10">
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      কুরআন ও সুন্নাহভিত্তিক বিশুদ্ধ ইসলামী জ্ঞানের প্রসার।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      জাতীয় ও আন্তর্জাতিক পর্যায়ে যোগ্য ইসলামী আলোচক ও দা‘য়ী
                      তৈরি করা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      কুরআন-সুন্নাহভিত্তিক যুগোপযোগী শিক্ষা গবেষণাকেন্দ্র
                      স্থাপন, পাঠক্রম ও শিক্ষাপ্রতিষ্ঠান প্রতিষ্ঠা ও পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      আস-সুন্নাহ ফাউন্ডেশনের চেতনাকে কেন্দ্রে রেখে স্কুল, কলেজ,
                      বিশ্ববিদ্যালয় ও কারিগরি বিদ্যালয় প্রতিষ্ঠা ও পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউটের মাধ্যমে বিভিন্ন
                      কারিগরি প্রশিক্ষণ প্রদানের মাধ্যমে ২০৩০ সাল নাগাদ বছরে ১
                      লক্ষ বেকার তরুণের কর্মসংস্থান সৃষ্টি।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      দরিদ্র ও অসচ্ছল মেধাবী শিক্ষার্থীদের শিক্ষাবৃত্তি, শিক্ষা
                      উপকরণ প্রদান ও সহায়ক কার্যক্রম পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      শিক্ষা, সংস্কৃতি ও নানা সামাজিক ও জীবনমুখী বিষয়ের ওপর
                      প্রতিযোগিতার আয়োজন।
                    </p>
                  </div>
                </div>
              )}

              {objectives === 1 && (
                <div className="p-10">
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      কুরআন ও সুন্নাহর আলোকে একত্ববাদ প্রতিষ্ঠা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      শিরক-বিদআদ এবং প্রান্তিকতা দূরকরণে দাওয়াহ কার্যক্রম
                      পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সৎকাজে উৎসাহ দান এবং অসৎকাজ থেকে বিরত রাখার লক্ষ্যে
                      সুপরিকল্পিত দাওয়াতি কার্যক্রম পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      আস-সুন্নাহ ফাউন্ডেশনের চেতনাকে কেন্দ্রে রেখে স্কুল, কলেজ,
                      বিশ্ববিদ্যালয় ও কারিগরি বিদ্যালয় প্রতিষ্ঠা ও পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      নবী কারীম (সা.)-এর মসজিদের আদলে শান্তিপূর্ণ ও কল্যাণকর
                      সমাজ গঠনে সহায়ক আদর্শ মসজিদ নির্মাণ ও পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      বিষয়বিশেষে ইসলামের দৃষ্টিভঙ্গি তুলে ধরার লক্ষ্যে বিভিন্ন
                      এলাকার মসজিদ, মাদরাসা, অডিটোরিয়াম প্রভৃতি সমাগমস্থলে
                      সাপ্তাহিক, মাসিক, বার্ষিক ও উপলক্ষ-সাময়িক দ্বীনি হালাকাহ,
                      মুক্ত মতবিনিময় ও আলোচনা-সভা আয়োজন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      বিশুদ্ধ ইসলামিক জ্ঞান, আকীদা, কর্মনীতি ও দৃষ্টিভঙ্গি তুলে
                      ধরে মৌলিক ও প্রামাণ্য বইপত্র প্রকাশ ও প্রচার।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      ইমাম, খতীব ও দা‘য়ীদের জন্য দাওয়াহ প্রশিক্ষণ।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      ফাউন্ডেশন কর্তৃক পরিচালিত বিভিন্ন সেবামূলক কার্যক্রমের
                      পাশাপাশি নির্ধারিত সিলেবাসের ভিত্তিতে দাওয়াহ প্রদান।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      বিষয়ভিত্তিক আলোচনা অনুষ্ঠানের তথ্যচিত্র ধারণ করে সামাজিক
                      যোগাযোগমাধ্যমে প্রচার।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      অমুসলিমদের উদ্দেশে ইসলামের সৌন্দর্য তুলে ধরে মৌলিক বই রচনা
                      ও অনুবাদগ্রন্থ প্রকাশ।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      ধর্মীয় ও সামাজিক কুসংস্কার সম্পর্কে জনসচেতনতা সৃষ্টি।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      ফ্যামিলি কাউন্সেলিং বিভাগ পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      দ্বীনি জিজ্ঞাসা ও পরামর্শের জন্য উন্মুক্ত ‘কল সেন্টার’
                      স্থাপন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      যুবসমাজ ও শিশু-কিশোরদের দৃঢ় নৈতিক শক্তিতে বলীয়ান করার জন্য
                      ইসলামী ইয়ুথ ক্লাব ও সংস্কৃতিকেন্দ্র পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সশরীরে দ্বীনি জিজ্ঞাসার উত্তর দেয়ার জন্য ‘শরয়ী সমাধান’
                      বিভাগ পরিচালনা।
                    </p>
                  </div>
                </div>
              )}

              {objectives === 2 && (
                <div className="p-10">
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      দারিদ্র্য বিমোচন, আর্তমানবতার সেবা ও সমৃদ্ধ দেশ গঠন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      প্রাকৃতিক দুর্যোগকালে উপদ্রুত অঞ্চলে ত্রাণ বিতরণ ও দুর্যোগ
                      পরবর্তীতে পুনর্বাসন কার্যক্রম পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সুপেয় পানির সুবিধাবঞ্চিত এলাকায় নলকূপ ও পানি শোধনাগার
                      স্থাপন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সাদাকায়ে জারিয়াহ, পরিবেশ সুরক্ষা ও স্বাবলম্বীকরণের লক্ষ্যে
                      অধিক ফলনশীল বৃক্ষরোপণ ও পরিচর্যা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      রমযান মাসে অভাবগ্রস্তদের মাঝে ইফতার সামগ্রী বিতরণ।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সচ্ছলদের পক্ষ থেকে কুরবানীর আয়োজন করে অসচ্ছলদের মধ্যে
                      বিতরণ।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      শিক্ষার্থীদের আত্মনির্ভরশীল করার জন্য প্রশিক্ষণ ও সহায়তা
                      প্রদান।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      এতিমদের পরিণত হওয়ার পর্যন্ত অভিভাবকের দায়িত্বে শিক্ষাদান ও
                      প্রতিপালন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      উপযোগী উপার্জন উপকরণ প্রদানের মাধ্যমে স্থায়ী টেকসই
                      স্বাবলম্বীকরণ কার্যক্রম পরিচালনা।
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="w-full h-200 flex justify-center mt-30">
        <div>
          <div className="text-center font-bold text-3xl mb-15">
            আয়-ব্যয়ের নীতিমালা
          </div>
          <div className="w-300 relative flex justify-center border border-[rgba(0,0,0,0.1)] rounded-2xl">
            <div className="w-[800px] h-[78px] grid grid-cols-1 md:grid-cols-3 border border-[rgba(0,0,0,0.1)] rounded-xl p-5 absolute -top-10 bg-white cursor-pointer">
              {iepContents.map((btn, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIepBtn(index);
                  }}
                  className={`rounded-xl p-2 cursor-pointer -m-2 transition duration-200 ${
                    iepBtn === index ? 'bg-emerald-100' : ''
                  }`}
                >
                  <FontAwesomeIcon
                    icon={btn.icon}
                    className="mr-2 text-green-500"
                  />
                  {btn.text}
                </button>
              ))}
            </div>
            <div className="w-300 mt-10 mb-10">
              {iepBtn === 0 && (
                <div className="p-10">
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      কুরআন ও সুন্নাহভিত্তিক বিশুদ্ধ ইসলামী জ্ঞানের প্রসার।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      জাতীয় ও আন্তর্জাতিক পর্যায়ে যোগ্য ইসলামী আলোচক ও দা‘য়ী
                      তৈরি করা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      কুরআন-সুন্নাহভিত্তিক যুগোপযোগী শিক্ষা গবেষণাকেন্দ্র
                      স্থাপন, পাঠক্রম ও শিক্ষাপ্রতিষ্ঠান প্রতিষ্ঠা ও পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      আস-সুন্নাহ ফাউন্ডেশনের চেতনাকে কেন্দ্রে রেখে স্কুল, কলেজ,
                      বিশ্ববিদ্যালয় ও কারিগরি বিদ্যালয় প্রতিষ্ঠা ও পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      আস-সুন্নাহ স্কিল ডেভেলপমেন্ট ইনস্টিটিউটের মাধ্যমে বিভিন্ন
                      কারিগরি প্রশিক্ষণ প্রদানের মাধ্যমে ২০৩০ সাল নাগাদ বছরে ১
                      লক্ষ বেকার তরুণের কর্মসংস্থান সৃষ্টি।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      দরিদ্র ও অসচ্ছল মেধাবী শিক্ষার্থীদের শিক্ষাবৃত্তি, শিক্ষা
                      উপকরণ প্রদান ও সহায়ক কার্যক্রম পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      শিক্ষা, সংস্কৃতি ও নানা সামাজিক ও জীবনমুখী বিষয়ের ওপর
                      প্রতিযোগিতার আয়োজন।
                    </p>
                  </div>
                </div>
              )}

              {iepBtn === 1 && (
                <div className="p-10">
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      কুরআন ও সুন্নাহর আলোকে একত্ববাদ প্রতিষ্ঠা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      শিরক-বিদআদ এবং প্রান্তিকতা দূরকরণে দাওয়াহ কার্যক্রম
                      পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সৎকাজে উৎসাহ দান এবং অসৎকাজ থেকে বিরত রাখার লক্ষ্যে
                      সুপরিকল্পিত দাওয়াতি কার্যক্রম পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      আস-সুন্নাহ ফাউন্ডেশনের চেতনাকে কেন্দ্রে রেখে স্কুল, কলেজ,
                      বিশ্ববিদ্যালয় ও কারিগরি বিদ্যালয় প্রতিষ্ঠা ও পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      নবী কারীম (সা.)-এর মসজিদের আদলে শান্তিপূর্ণ ও কল্যাণকর
                      সমাজ গঠনে সহায়ক আদর্শ মসজিদ নির্মাণ ও পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      বিষয়বিশেষে ইসলামের দৃষ্টিভঙ্গি তুলে ধরার লক্ষ্যে বিভিন্ন
                      এলাকার মসজিদ, মাদরাসা, অডিটোরিয়াম প্রভৃতি সমাগমস্থলে
                      সাপ্তাহিক, মাসিক, বার্ষিক ও উপলক্ষ-সাময়িক দ্বীনি হালাকাহ,
                      মুক্ত মতবিনিময় ও আলোচনা-সভা আয়োজন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      বিশুদ্ধ ইসলামিক জ্ঞান, আকীদা, কর্মনীতি ও দৃষ্টিভঙ্গি তুলে
                      ধরে মৌলিক ও প্রামাণ্য বইপত্র প্রকাশ ও প্রচার।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      ইমাম, খতীব ও দা‘য়ীদের জন্য দাওয়াহ প্রশিক্ষণ।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      ফাউন্ডেশন কর্তৃক পরিচালিত বিভিন্ন সেবামূলক কার্যক্রমের
                      পাশাপাশি নির্ধারিত সিলেবাসের ভিত্তিতে দাওয়াহ প্রদান।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      বিষয়ভিত্তিক আলোচনা অনুষ্ঠানের তথ্যচিত্র ধারণ করে সামাজিক
                      যোগাযোগমাধ্যমে প্রচার।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      অমুসলিমদের উদ্দেশে ইসলামের সৌন্দর্য তুলে ধরে মৌলিক বই রচনা
                      ও অনুবাদগ্রন্থ প্রকাশ।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      ধর্মীয় ও সামাজিক কুসংস্কার সম্পর্কে জনসচেতনতা সৃষ্টি।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      ফ্যামিলি কাউন্সেলিং বিভাগ পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      দ্বীনি জিজ্ঞাসা ও পরামর্শের জন্য উন্মুক্ত ‘কল সেন্টার’
                      স্থাপন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      যুবসমাজ ও শিশু-কিশোরদের দৃঢ় নৈতিক শক্তিতে বলীয়ান করার জন্য
                      ইসলামী ইয়ুথ ক্লাব ও সংস্কৃতিকেন্দ্র পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সশরীরে দ্বীনি জিজ্ঞাসার উত্তর দেয়ার জন্য ‘শরয়ী সমাধান’
                      বিভাগ পরিচালনা।
                    </p>
                  </div>
                </div>
              )}

              {iepBtn === 2 && (
                <div className="p-10">
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      দারিদ্র্য বিমোচন, আর্তমানবতার সেবা ও সমৃদ্ধ দেশ গঠন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      প্রাকৃতিক দুর্যোগকালে উপদ্রুত অঞ্চলে ত্রাণ বিতরণ ও দুর্যোগ
                      পরবর্তীতে পুনর্বাসন কার্যক্রম পরিচালনা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সুপেয় পানির সুবিধাবঞ্চিত এলাকায় নলকূপ ও পানি শোধনাগার
                      স্থাপন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সাদাকায়ে জারিয়াহ, পরিবেশ সুরক্ষা ও স্বাবলম্বীকরণের লক্ষ্যে
                      অধিক ফলনশীল বৃক্ষরোপণ ও পরিচর্যা।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      রমযান মাসে অভাবগ্রস্তদের মাঝে ইফতার সামগ্রী বিতরণ।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      সচ্ছলদের পক্ষ থেকে কুরবানীর আয়োজন করে অসচ্ছলদের মধ্যে
                      বিতরণ।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      শিক্ষার্থীদের আত্মনির্ভরশীল করার জন্য প্রশিক্ষণ ও সহায়তা
                      প্রদান।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      এতিমদের পরিণত হওয়ার পর্যন্ত অভিভাবকের দায়িত্বে শিক্ষাদান ও
                      প্রতিপালন।
                    </p>
                  </div>
                  <div className="flex items-center mb-3 mt-2">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="bg-green-700 text-white p-1 rounded-full text-[10px] mr-3"
                    />
                    <p className="emerald-950 font-semibold text-sm">
                      উপযোগী উপার্জন উপকরণ প্রদানের মাধ্যমে স্থায়ী টেকসই
                      স্বাবলম্বীকরণ কার্যক্রম পরিচালনা।
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
