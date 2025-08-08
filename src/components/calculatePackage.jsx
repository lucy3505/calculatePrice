import { Button, Card, Col, Row } from "antd";
import { Flex, Radio } from "antd";
import { use, useEffect, useState } from "react";
import "./kaiping.css";
import { Form, Input, Modal } from "antd";

function CalculatePackage({ getPackageInfo, packingHeavy }) {
  const [form] = Form.useForm();

  const [open, setOpen] = useState(false);
  const [onePackageTonnage, setOnePackageTonnage] = useState(5);
  const [showResult, setShowResult] = useState(false);

  const onCreate = values => {
    // console.log("Received values of form: ", values);

    const tonnagePerPackage = Math.floor(values.tonnage / values.pkgNum);
    setOnePackageTonnage(tonnagePerPackage);
    // setFormValues(values);
    let packingHeavy = 0;
    if (tonnagePerPackage < 3) {
      packingHeavy = 10;
    }
    if (tonnagePerPackage >= 3 && tonnagePerPackage <= 5) {
      packingHeavy = 5;
    }
    if (tonnagePerPackage > 5) {
      packingHeavy = 0;
    }
    setShowResult(true);
    getPackageInfo(packingHeavy);
    setOpen(false);
  };
  //   useEffect(() => {
  //     setShowResult(false);
  //   }, [packingHeavy]);
  return (
    <>
      {showResult && (
        <div>
          <p>总吨位：{form.getFieldValue("tonnage")}</p>
          <p>打包数：{form.getFieldValue("pkgNum")}</p>
          <p>
            每包吨位：
            {(
              form.getFieldValue("tonnage") / form.getFieldValue("pkgNum")
            )?.toFixed(2)}
          </p>
        </div>
      )}
      <Button
        type="primary"
        className="calculatePackage"
        onClick={() => setOpen(true)}
      >
        每包吨位计算
      </Button>

      <Modal
        open={open}
        title="计算包数与每包吨位"
        okText="提交"
        cancelText="取消"
        okButtonProps={{ autoFocus: true, htmlType: "submit" }}
        onCancel={() => setOpen(false)}
        destroyOnHidden
        modalRender={dom => (
          <Form
            layout="vertical"
            form={form}
            name="form_in_modal"
            initialValues={{ modifier: "public" }}
            clearOnDestroy
            onFinish={values => onCreate(values)}
          >
            {dom}
          </Form>
        )}
      >
        <Form.Item
          name="tonnage"
          label="总吨位"
          rules={[
            {
              required: true,
              message: "请输入吨位!",
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="pkgNum" label="要求的打包数">
          <Input type="textarea" />
        </Form.Item>
      </Modal>
    </>
  );
}

export default CalculatePackage;
