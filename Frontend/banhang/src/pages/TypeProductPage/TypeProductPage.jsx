import NavbarComponent from "../../components/NavbarComponent/NavbarComponent";
import CardComponent from "../../components/CardComponent/CardComponent";
import { Pagination, Row } from "antd";
import { WrapperNavbar, WrapperProducts } from "./style";
import { useParams } from 'react-router-dom'

const TypeProductPage = () => {
  const onChange = (page) => {
    console.log(page);
  };
  const { type } = useParams()
console.log(type)

  return (
    <Row gutter={16}>
      <WrapperNavbar span={4}>
        <NavbarComponent />
      </WrapperNavbar>

      <WrapperProducts span={20}>
        <CardComponent />
        <CardComponent />
        <CardComponent />
        <CardComponent />
        <CardComponent />
        <CardComponent />
        <CardComponent />
        <CardComponent />

        <div style={{ width: "100%", marginTop: 20, textAlign: "center" }}>
          <Pagination
            showQuickJumper
            defaultCurrent={1}
            total={100}
            onChange={onChange}
          />
        </div>
      </WrapperProducts>
    </Row>
  );
};

export default TypeProductPage;

console.log(TypeProductPage);