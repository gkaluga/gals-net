import { Button } from "@heroui/react";
import { useNavigate } from "react-router";


const NotFound = () => {

  const navigate = useNavigate();

  return (
    <div
      className="my-0 mx-auto sm:my-50px mw-1400px flex flex-col items-center"
      style={{ maxWidth: "1400px" }}
    >
      <h1 className="text-9xl font-bold text-center mb-5 mt-16">404</h1>
      <h1 className="text-4xl font-bold text-center mb-10 mt-5">
        Страница не найдена 
      </h1>
      <Button
        color="primary"
        className="text-white mb-20"
        variant="shadow"
        onPress={() => navigate("/")}
      >
        Вернуться на главную
      </Button>
    </div>
  );
};

export default NotFound;
