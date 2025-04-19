import { Card, Input, Button } from "@heroui/react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Password:", password);
    navigate('/profile')
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md p-4"
      >
        <Card className="p-6 shadow-lg space-y-4 text-foreground">
          <h2 className="text-2xl font-semibold text-center">Вход в систему</h2>

          <div className="space-y-6">
            <Input
              label="Email"
              type="email"
              placeholder="Введите email"
              value={email}
              variant="underlined"
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              label="Пароль"
              type="password"
              placeholder="Введите пароль"
              value={password}
              variant="underlined"
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button className="w-full" color="primary" variant="shadow" onPress={handleLogin}>
              Войти
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
