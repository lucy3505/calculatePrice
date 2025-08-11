import { Card, Col, Row, Tooltip, Form, Button, InputNumber } from "antd";
import { Flex, Radio } from "antd";
import { useEffect, useState, useCallback, use } from "react";
import "./kaiping.css";
const InitialTotalPrice = 45;
function Qiebian() {
  const [thickness, setThickness] = useState(45);
  const [width, setWidth] = useState(0);
  const [texture, setTexture] = useState(0);

  const [price, setPrice] = useState(0);

  const [less18, setLess18] = useState(0);
  const [more18, setMore18] = useState(0);
  const [count, setCount] = useState(1);
  const [reset, setReset] = useState(true);
  const [special, setSpecial] = useState(0);
  const [form] = Form.useForm();

  const style = {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  };
  const options = [
    { label: "Q235", value: 0 },
    { label: "Q355", value: 10 },
  ];

  const changeCount = value => {
    console.log(value);
    setCount(value);
  };

  useEffect(() => {
    let total =
      length + Number(thickness) + width + less18 + more18 + texture + special;

    if (Number(thickness) === 50 && count >= 9) {
      const num = count - 8;
      total = total + num * 7;
    }
    if (Number(thickness) === 45 && count >= 7) {
      const num = count - 6;
      total = total + num * 7;
    }

    if (total === InitialTotalPrice) {
      setReset(true);
    } else {
      setReset(false);
    }

    setPrice(total);
  }, [count, length, thickness, width, less18, more18, texture, special]);

  const handleRest = () => {
    if (reset) return;

    setThickness(45);
    setWidth(0);
    setMore18(0);
    setLess18(0);
    setCount(1);

    setTexture(0);
    setSpecial(0);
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
          <Card title="纵剪厚度(mm)" variant="borderless">
            <Flex gap="middle">
              <Radio.Group
                value={thickness}
                buttonStyle="solid"
                style={style}
                onChange={e => setThickness(e.target.value)}
              >
                <Radio.Button value={50}>1.00-1.39</Radio.Button>
                <Radio.Button value={45}>1.40-3.99</Radio.Button>
                <Radio.Button value={"50"}>4.00-6.00</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>
        <Col span={3}>
          <Card
            title="纵剪宽度(mm)"
            variant="borderless"
            extra={<Tooltip title="纵剪宽度">?</Tooltip>}
          >
            <Flex gap="middle">
              <Radio.Group
                value={width}
                buttonStyle="solid"
                style={style}
                onChange={e => setWidth(e.target.value)}
              >
                <Radio.Button value={0}> &lt;=1500</Radio.Button>
                <Radio.Button value={5}>&gt;1500</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>
        <Col span={4}>
          <Card title="条数" variant="borderless" type="inner">
            <Flex gap="middle">
              <InputNumber
                min={1}
                // defaultValue={3}
                value={count}
                onChange={value => {
                  changeCount(value);
                }}
              />
            </Flex>
          </Card>
        </Col>

        <Col span={8}>
          <Card title="原卷切分（默认不切）" variant="borderless" type="inner">
            <Flex gap="middle">
              <Card type="inner" title="<=18吨">
                <Radio.Group
                  value={less18}
                  buttonStyle="solid"
                  style={style}
                  onChange={e => setLess18(e.target.value)}
                >
                  <Radio.Button value={5}> 一分二</Radio.Button>
                  <Radio.Button value={15}>一分三</Radio.Button>
                  <Radio.Button value={40}>一分四</Radio.Button>
                </Radio.Group>
              </Card>
              <Card type="inner" title=">18吨">
                <Radio.Group
                  value={more18}
                  buttonStyle="solid"
                  style={style}
                  onChange={e => setMore18(e.target.value)}
                >
                  <Radio.Button value={5}> 一分二</Radio.Button>
                  <Radio.Button value={10}>一分三</Radio.Button>
                  <Radio.Button value={30}>一分四</Radio.Button>
                </Radio.Group>
              </Card>
            </Flex>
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
                <Radio.Button value={0}>抗拉&lt;550</Radio.Button>
                <Radio.Button value={20}>550-699</Radio.Button>
                <Radio.Button value={30}>700-800</Radio.Button>
              </Radio.Group>
            </Flex>
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default Qiebian;
