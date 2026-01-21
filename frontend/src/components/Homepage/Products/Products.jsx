import React from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import NewArrival from "./Newarrival/NewArrival";
import BestSelling from "./BestSelling/BestSelling";
import Featured from "./Featured/Featured";
import { useGetProductsQuery } from "../../../Features/Api/Elecronics.Api";

const Products = () => {
  // const [activeTab, setActiveTab] = React.useState('newArrival');
  const { data, isLoading, isError } = useGetProductsQuery();
  // console.log(data);

  return (
    <div className="container mx-auto px-4">
      <Tabs>
        <TabList className="flex space-x-6 pb-6">
          <Tab
            className="pb-2 text-gray-500 font-medium text-sm cursor-pointer focus:outline-none"
            selectedClassName="text-black font-semibold border-b-2 border-black"
          >
            New Arrival
          </Tab>
          <Tab
            className="pb-2 text-gray-500 font-medium text-sm cursor-pointer focus:outline-none"
            selectedClassName="text-black font-semibold border-b-2 border-black"
          >
            Bestseller
          </Tab>
          <Tab
            className="pb-2 text-gray-500 font-medium text-sm cursor-pointer focus:outline-none"
            selectedClassName="text-black font-semibold border-b-2 border-black"
          >
            Featured Products
          </Tab>
        </TabList>

        <TabPanel>
          <NewArrival />
        </TabPanel>
        <TabPanel>
          <BestSelling />
        </TabPanel>
        <TabPanel>
          <Featured />
        </TabPanel>
      </Tabs>{" "}
    </div>
  );
};

export default Products;
