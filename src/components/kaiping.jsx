import { Button, Card, Col, Row } from "antd";
import { Flex, Radio } from "antd";
import { use, useEffect, useState } from "react";
import "./kaiping.css";

import CalculatePackage from "./calculatePackage";
const InitialTotalPrice = 40;
function Kaiping() {
  const [thickness, setThickness] = useState(InitialTotalPrice);
  const [width, setWidth] = useState(0);
  const [length, setLength] = useState(0);
  const [multiple, setMultiple] = useState(0);
  const [special, setSpecial] = useState(0);
  const [pattern, setPattern] = useState(0);
  const [packing, setPacking] = useState(0);
  const [packingHeavy, setPackingHeavy] = useState(0);
  const [price, setPrice] = useState(0);
  const [texture, setTexture] = useState(0);
  const [reset, setReset] = useState(true);

  const style = {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  };
  const options = [
    { label: "Q235", value: 0 },
    { label: "Q355", value: 10 },
  ];

  useEffect(() => {
    let price = 0;
    if (length === "5") {
      price =
        Number(length) +
        thickness +
        width +
        multiple +
        special +
        packing +
        pattern +
        packingHeavy +
        texture;
    } else {
      price =
        length +
        thickness +
        width +
        multiple +
        special +
        packing +
        pattern +
        packingHeavy +
        texture;
    }
    if (price === InitialTotalPrice) {
      setReset(true);
    } else {
      setReset(false);
    }
    setPrice(price);
  }, [
    thickness,
    width,
    length,
    multiple,
    special,
    packing,
    pattern,
    packingHeavy,
    texture,
  ]);
  useEffect(() => {
    let price = 0;

    price =
      length +
      thickness +
      width +
      multiple +
      special +
      packing +
      pattern +
      packingHeavy +
      texture;

    setPrice(price);
    setReset(true);
  }, []);

  useEffect(() => {}, [packingHeavy]);
  const handleRest = () => {
    if (reset) return;
    setLength(0);
    setThickness(40);
    setWidth(0);
    setMultiple(0);
    setSpecial(0);
    setPattern(0);
    setPacking(0);
    setPackingHeavy(0);
    setTexture(0);
  };

  const getPackageInfo = values => {
    console.log("Received values of form: ", values);
    setPackingHeavy(values);
  };
  return (
    <>
      <div className="price">
        单价：{price}
        <Button type="primary" className="reset" onClick={handleRest}>
          {reset ? "已重置" : "重置"}
        </Button>
      </div>
      <Radio.Group
        block
        options={options}
        optionType="button"
        buttonStyle="solid"
        value={texture}
        onChange={e => setTexture(e.target.value)}
        className="texture"
      />
      <Row gutter={10}>
        <Col span={3}>
          <Card title="开平厚度(mm)" variant="borderless">
            <Flex gap="middle">
              <Radio.Group
                value={thickness}
                buttonStyle="solid"
                style={style}
                onChange={e => setThickness(e.target.value)}
              >
                <Radio.Button value={45}>0.5-2.0</Radio.Button>
                <Radio.Button value={40}>2.1-11.9</Radio.Button>
                <Radio.Button value={50}>12.0-14.0</Radio.Button>
                <Radio.Button value={60}>14.1-16.0</Radio.Button>
                <Radio.Button value={80}>16.1-18.0</Radio.Button>
                <Radio.Button value={100}>18.1-20.0</Radio.Button>
                <Radio.Button value={120}>20.1-22.0</Radio.Button>
                <Radio.Button value={150}>22.1-25.0</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>
        <Col span={3}>
          <Card title="开平宽度(mm)" variant="borderless">
            <Flex gap="middle">
              <Radio.Group
                value={width}
                buttonStyle="solid"
                style={style}
                onChange={e => setWidth(e.target.value)}
              >
                <Radio.Button value={0}> &lt;1800</Radio.Button>
                <Radio.Button value={5}>&gt;=1800</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>
        <Col span={4}>
          <Card title="开平长度" variant="borderless" type="inner">
            <Flex gap="middle">
              <Radio.Group
                buttonStyle="solid"
                style={style}
                value={length}
                onChange={e => setLength(e.target.value)}
              >
                <Radio.Button value={35}>1299-1000</Radio.Button>
                <Radio.Button value={15}>1300-1500</Radio.Button>
                <Radio.Button value="5">1500-2000</Radio.Button>
                <Radio.Button value={0}>2001-11800</Radio.Button>
                <Radio.Button value={5}>11800-13000</Radio.Button>
                <Radio.Button value={10}>13001-13999</Radio.Button>
                <Radio.Button value={30}>&gt;=14000</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>

        <Col span={3}>
          <Card title="多规格" variant="borderless" type="inner">
            <Flex gap="middle">
              <Radio.Group
                value={multiple}
                buttonStyle="solid"
                style={style}
                onChange={e => setMultiple(e.target.value)}
              >
                <Radio.Button value={0}>1-2</Radio.Button>
                <Radio.Button value={5}>3-6</Radio.Button>
                <Radio.Button value={10}>7-10</Radio.Button>
                <Radio.Button value={15}>11-14</Radio.Button>
                <Radio.Button value={20}>15-18</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>
        <Col span={2}>
          <Card title="花纹卷？" variant="borderless" type="inner">
            <Flex gap="middle">
              <Radio.Group
                value={pattern}
                buttonStyle="solid"
                style={style}
                onChange={e => setPattern(e.target.value)}
              >
                <Radio.Button value={0}>否</Radio.Button>
                <Radio.Button value={5}>是</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>

        <Col span={3}>
          <Card title="打包道数" variant="borderless" type="inner">
            <Flex gap="middle">
              <Radio.Group
                value={packing}
                buttonStyle="solid"
                style={style}
                onChange={e => setPacking(e.target.value)}
              >
                <Radio.Button value={0}>0-2道</Radio.Button>
                <Radio.Button value={5}>3-5道</Radio.Button>
                <Radio.Button value={10}>&gt;=6道</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>
        <Col span={3}>
          <Card title="每包吨位" variant="borderless" type="inner">
            <Flex gap="middle">
              <Radio.Group
                buttonStyle="solid"
                style={style}
                value={packingHeavy}
                onChange={e => setPackingHeavy(e.target.value)}
              >
                <Radio.Button value={10}>0-3吨</Radio.Button>
                <Radio.Button value={5}>3.01-5吨</Radio.Button>
                <Radio.Button value={0}>&gt;5吨</Radio.Button>
              </Radio.Group>
            </Flex>
            <CalculatePackage
              getPackageInfo={getPackageInfo}
              packingHeavy={packingHeavy}
            />
          </Card>
        </Col>
        <Col span={3}>
          <Card title="特殊材质" variant="borderless" type="inner">
            <Flex gap="middle">
              <Radio.Group
                buttonStyle="solid"
                style={style}
                value={special}
                onChange={e => setSpecial(e.target.value)}
              >
                <Radio.Button value={0}>抗拉0-399</Radio.Button>
                <Radio.Button value={5}>400-500</Radio.Button>
                <Radio.Button value={10}>500-600</Radio.Button>
                <Radio.Button value={30}>600-700</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default Kaiping;
