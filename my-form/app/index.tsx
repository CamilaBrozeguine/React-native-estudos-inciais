import React from "react";
import { View, Text} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { Input } from "@/components/input";
import { Button } from "@/components/Button";
import { LinearGradient } from 'expo-linear-gradient';


export default function App() {
  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      nome: "",
    },
  });

  const onSubmit = (data: any) => {
    console.log("Dados enviados:", data);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Nome:</Text>

      <Controller
        name="nome"
        control={control}
        rules={{
          required: "O nome é obrigatório",   // campo obrigatório
          minLength: { value: 3, message: "Mínimo de 3 caracteres" }, // mínimo de letras
        }}
        render={({ field }) => (
          <Input
            placeholder="Digite seu nome"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />

    <Text>Segundo Nome:</Text>

      <Controller
        name ="sobrenome"
        control = {control}
        rules = {{
          required: "O sobrenome é obrigatório",   // campo obrigatório
          minLength: { value: 3, message: "Mínimo de 3 caracteres" }, // mínimo de letras
        }}
        render={({ field }) => (
          <Input
            placeholder="Digite seu sobrenome"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />

      {/* Mostra mensagem de erro se houver */}
          {errors.nome && (
            <Text style={{ color: "red", marginBottom: 10 }}>
              {errors.nome.message}
            </Text>
          )}
          {errors.sobrenome && (
            <Text style={{ color: "red", marginBottom: 10 }}>
              {errors.sobrenome.message}
            </Text>
          )}


      <Text>Senha:</Text>
      <Controller
        name="senha"
        control={control}
        rules={{
          required: "A senha é obrigatória",
          minLength: { value: 8, message: "Mínimo de 8 caracteres" },
          pattern: {
            value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])/, 
            message: "Precisa ter pelo menos 1 letra maiúscula e 1 caractere especial",
          },
        }}
        render={({ field }) => (
          <Input
            placeholder="Digite sua senha"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            secureTextEntry
          />
        )}
      />

      <LinearGradient
        colors={["#00c6ff", "#df4956"]}
        style={{ borderRadius: 8, overflow: "hidden" , marginTop: 16  }}
        start={{ x: 1, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Button title="Enviar" onPress={handleSubmit(onSubmit)} />
      </LinearGradient>
    </View>
  );
}