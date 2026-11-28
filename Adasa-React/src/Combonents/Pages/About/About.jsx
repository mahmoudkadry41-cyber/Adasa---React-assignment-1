import React, { useState } from "react";
import "./About.css";
import { posts, categories, siteinfo } from "../../../assets/posts.js";

import Authorcard from "../../FixedCombonents/Authorcard";
export default function About() {
  return (
    <div>
      <section className="Herosection flex flex-col items-center justify-center gap-15 min-h-200">
        <div className="flex flex-col justify-center items-center  w-[92%] md:w-[85%] lg:w-[80%]">
          <div className="mb-10 p-3 border border-amber-500 rounded-full flex justify-center items-center gap-3.5 bg-[#fe5d003b]">
            <div className="flex gap-1.5">
              <div className="animate-pulse w-1.5 h-1.5 bg-amber-300 rounded-full"></div>
              <div className="animate-ping w-1.5 h-1.5 bg-amber-300 rounded-full"></div>
            </div>
            <span className="text-white text-sm font-bold ">من نحن</span>
          </div>
          <h1 className="text-white text-[45px] text-center font-bold">
            مهمتنا هي{" "}
            <span className="text-transparent bg-clip-text bg-[linear-gradient(to_left,rgba(254,154,0,0.85),rgba(254,200,0,0.85))]">
              الإعلام والإلهام
            </span>
          </h1>
          <p className="text-[24px] text-center text-[#525050]">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة
            المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 items-center gap-3 p-6 mb-10 w-[92%] md:w-[85%] lg:w-[80%]">
          <div className="bg-[#171716]  h-35 border border-[#635f5d] flex flex-col justify-between items-center p-3 rounded-2xl">
            <i className="fa-solid fa-people-group text-amber-600 text-3xl "></i>
            <span className="text-white font-bold text-center">+2مليون</span>
            <span className="text-sm text-[#635f5d]">قارئ شهريا</span>
          </div>
          <div className="bg-[#171716]  h-35 border border-[#635f5d] flex flex-col justify-between items-center p-3 rounded-2xl">
            <i className="fa-regular fa-newspaper text-amber-600 text-3xl "></i>
            <span className="text-white font-bold text-center">+500</span>
            <span className="text-sm text-[#635f5d]">مقالة منشورة</span>
          </div>
          <div className="bg-[#171716] h-35 border border-[#635f5d] flex flex-col justify-between items-center p-3 rounded-2xl">
            <i className="fa-solid fa-pen-nib text-amber-600 text-3xl "></i>
            <span className="text-white font-bold text-center">+50</span>
            <span className="text-sm text-[#635f5d]">كاتب خبير</span>
          </div>
          <div className="bg-[#171716] h-35 border border-[#635f5d] flex flex-col justify-between items-center p-3 rounded-2xl">
            <i className="fa-solid fa-book-open text-amber-600 text-3xl "></i>
            <span className="text-white font-bold text-center">+15</span>
            <span className="text-sm text-[#635f5d]">تصنيف</span>
          </div>
        </div>
      </section>
      <section className="flex flex-col justify-center items-center gap-16 bg-[#171716]  border border-[#635f5d] min-h-200 p-10">
        <div className="flex justify-center items-center gap-3">
          <div className="w-2 bg-linear-to-b to-amber-200 from-amber-900 h-11 rounded-full"></div>
          <h2 className="text-white text-[45px] font-bold ">قيمنا </h2>
          <div className="w-2 bg-linear-to-b to-amber-200 from-amber-900 h-11 rounded-full"></div>
        </div>

        <p className="text-[24px] text-center text-[#525050]">
          المبادئ التي توجه كل ما نقوم بإنشائه
        </p>

        <div className="w-[92%] md:w-[85%] lg:w-[80%]  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#171716] h-35 border border-[#635f5d] flex flex-col justify-center gap-3 items-center p-3 rounded-2xl group duration-300 hover:bg-[#2D2113] hover:border-amber-600">
            <i className="fa-solid fa-bullseye text-amber-600 text-3xl "></i>
            <span className="text-white font-bold text-center group-hover:text-amber-600 duration-300">
              الجودة اولا
            </span>
            <span className="text-sm text-[#635f5d]">
              محتوى مدروس ومكتوب بخبرة
            </span>
          </div>
          <div className="bg-[#171716]h-35 border border-[#635f5d] flex flex-col justify-center gap-3 items-center p-3 rounded-2xl group duration-300 hover:bg-[#2D2113] hover:border-amber-600">
            <i className="fa-solid fa-bolt text-amber-600 text-3xl "></i>
            <span className="text-white font-bold text-center group-hover:text-amber-600 duration-300">
              تركيز عملي
            </span>
            <span className="text-sm text-[#635f5d]">
              أمثلة واقعية يمكنك تطبيقها اليوم
            </span>
          </div>
          <div className="bg-[#171716] h-35 border border-[#635f5d] flex flex-col justify-center gap-3 items-center p-3 rounded-2xl group duration-300 hover:bg-[#2D2113] hover:border-amber-600">
            <i className="fa-solid fa-handshake text-amber-600 text-3xl "></i>
            <span className="text-white font-bold text-center group-hover:text-amber-600 duration-300">
              المجتمع
            </span>
            <span className="text-sm text-[#635f5d]">
              تعلم مع آلاف المصورين
            </span>
          </div>
          <div className="bg-[#171716] h-35 border border-[#635f5d] flex flex-col justify-center gap-3 items-center p-3 rounded-2xl group duration-300 hover:bg-[#2D2113] hover:border-amber-600">
            <i className="fa-solid fa-arrows-rotate text-amber-600 text-3xl "></i>
            <span className="text-white font-bold text-center group-hover:text-amber-600 duration-300">
              دائماً محدث
            </span>
            <span className="text-sm text-[#635f5d]">
              أحدث الاتجاهات وأفضل الممارسات
            </span>
          </div>
        </div>
      </section>
      <section className="bg-black border border-[#635f5d] flex flex-col justify-center items-center gap-15">
        <div className="container1 flex flex-col justify-center items-center m-auto w-[92%] md:w-[85%] lg:w-[80%]">
          <div className="mt-10 p-3 border border-amber-500 rounded-full flex justify-center items-center gap-3.5 bg-[#fe5d003b]">
            <div className="flex gap-1.5">
              <div className="animate-pulse w-1.5 h-1.5 bg-amber-300 rounded-full"></div>
            </div>
            <span className="text-white text-sm font-bold ">فريقنا</span>
          </div>
          <h2 className="text-white text-[45px] text-center font-bold">
            تعرف على كتابنا
          </h2>
          <p className="text-[24px] text-center text-[#525050]">
            فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع
            المجتمع.
          </p>
        </div>
        <div className="w-[92%] md:w-[85%] lg:w-[80%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-5">
          {posts.map((post) => (
            <Authorcard
              img={post.image}
              post={post}
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              readTime={post.readTime}
              author={post.author.name}
              role={post.author.role}
              avatar={post.author.avatar}
              category={post.category}
              key={post.id}
            ></Authorcard>
          ))}
        </div>
      </section>
    </div>
  );
}
