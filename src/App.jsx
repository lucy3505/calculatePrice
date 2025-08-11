import { useState } from "react";

import { Card, Col, Row } from "antd";
import { Flex, Radio } from "antd";
import Kaiping from "./components/kaiping";
import Qiebian from "./components/qiebian";
import Fentiao from "./components/fentiao";
const tabListNoTitle = [
  {
    key: "kaiping235",
    label: "热轧板",
  },
  {
    key: "qiebian",
    label: "切边",
  },
  {
    key: "fentiao",
    label: "分条",
  },
];
const contentListNoTitle = {
  kaiping235: <Kaiping />,
  qiebian: <Qiebian />,
  fentiao: <Fentiao />,
};

function App() {
  const [activeTabKey2, setActiveTabKey2] = useState("kaiping235");

  const onTab2Change = key => {
    debugger;
    setActiveTabKey2(key);
  };
  const style = {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  };

  return (
    <>
      <Card
        style={{ width: "100%" }}
        tabList={tabListNoTitle}
        activeTabKey={activeTabKey2}
        tabBarExtraContent={<a href="#">More</a>}
        onTabChange={onTab2Change}
        tabProps={{
          size: "middle",
        }}
      >
        {contentListNoTitle[activeTabKey2]}
      </Card>
    </>
  );
}

export default App;
