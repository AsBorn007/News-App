
import React from "react";
import Wrapper from "../Wrapper/Wrapper";
import style from "/src/Css/button.module.css";
import { UseMyNewsContext } from "../../ContextAPI/NewsContext";

const Category = ({ className }) => {
  const Categories = [
    "business",
    "entertainment",
    "general",
    "health",
    "science",
    "sports",
    "technology",
  ];

  const { fetchNewsData } = UseMyNewsContext();

  const handleTagTabs = async (e) => {
    const CatValue = e.currentTarget.value;

    await fetchNewsData(
      `latest-news?category=${CatValue}&language=en`
    );
  };

  return (
    <div className={`${className} bg-[#fefefe] pt-1 pb-1`}>
      <Wrapper>
        <div
          className={`tnsCollection mt-8 mb-6 w-full overflow-x-auto ${style.scrollBar_none}`}
        >
          <div className="flex w-max min-w-full justify-center gap-4 px-4">
            {Categories.map((CategoriesItem) => (
              <button
                value={CategoriesItem}
                onClick={handleTagTabs}
                key={CategoriesItem}
                className="btn btn-primary bg-[#1c2f49] shrink-0 whitespace-nowrap"
              >
                {CategoriesItem.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </Wrapper>
    </div>
  );
};

export default Category;
