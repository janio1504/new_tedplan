import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import logo from "../img/logo_tedplan_login.png";
import logoSi from "../img/logo_si.png";
import {
  BrandCenter,
  BrandDescription,
  BrandFooter,
  BrandLogoWrap,
  BrandName,
  BrandPanel,
  BrandTag,
  BrandTitle,
  BrandTop,
  Container,
  FeatureItem,
  FeatureList,
  Field,
  ForgotPasswordLink,
  Form,
  FormEyebrow,
  FormInner,
  FormLogoMobile,
  FormPanel,
  FormRow,
  FormSubtitle,
  FormTitle,
  Input,
  InputWrap,
  Label,
  RememberLabel,
  SecurityNote,
  SubmitButton,
  TogglePassword,
} from "../styles/login";
import { destroyCookie } from "nookies";
import { toast } from "react-toastify";
import {
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaShieldAlt,
  FaUser,
  FaWater,
} from "react-icons/fa";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const { signIn } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    destroyCookie(undefined, "tedplan.token", {});
    destroyCookie(undefined, "tedplan.id_usuario", {});
  }, []);

  async function handleSignIn(data) {
    try {
      setLoading(true);
      await signIn(data);
    } catch (error) {
      toast.error("Usuário ou senha inválido!", {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container>
      <BrandPanel>
        <BrandTop>
          <BrandLogoWrap>
            <Image src={logo} alt="TedPlan" priority width={160} height={48} />
            <BrandName>TedPlan</BrandName>
          </BrandLogoWrap>
        </BrandTop>

        <BrandCenter>
          <BrandTag>
            <FaWater />
            SIMISAB
          </BrandTag>
          <BrandTitle>
            Sistema Municipal de Informações de Saneamento Básico
          </BrandTitle>
          <BrandDescription>
            Acompanhe cadastros, gestão, prestação de serviços e monitoramento
            dos indicadores de saneamento do seu município.
          </BrandDescription>

          <FeatureList>
            <FeatureItem>
              <FaCheckCircle />
              Cadastro municipal e prestadores de serviços
            </FeatureItem>
            <FeatureItem>
              <FaCheckCircle />
              Indicadores de água, esgoto, drenagem e resíduos
            </FeatureItem>
            <FeatureItem>
              <FaCheckCircle />
              Gestão, monitoramento e relatórios SIMISAB
            </FeatureItem>
          </FeatureList>
        </BrandCenter>

        <BrandFooter>
          <span>&copy; {new Date().getFullYear()} TedPlan</span>
          <span>
            <FaShieldAlt />
            Dados protegidos conforme a LGPD
          </span>
        </BrandFooter>
      </BrandPanel>

      <FormPanel>
        <FormInner>
          <FormLogoMobile>
            <Image src={logoSi} alt="SIMISAB" priority width={72} height={48} />
          </FormLogoMobile>

          <FormEyebrow>Área do Município</FormEyebrow>
          <FormTitle>Bem-vindo(a) de volta</FormTitle>
          <FormSubtitle>
            Informe suas credenciais para acessar o sistema
          </FormSubtitle>

          <Form onSubmit={handleSubmit(handleSignIn)}>
            <Field>
              <Label htmlFor="login">Login</Label>
              <InputWrap>
                <FaUser />
                <Input
                  {...register("login")}
                  id="login"
                  type="text"
                  placeholder="Seu usuário"
                  name="login"
                  autoComplete="username"
                />
              </InputWrap>
            </Field>

            <Field>
              <Label htmlFor="senha">Senha</Label>
              <InputWrap>
                <FaLock />
                <Input
                  {...register("senha")}
                  id="senha"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  name="senha"
                  autoComplete="current-password"
                  style={{ paddingRight: 48 }}
                />
                <TogglePassword
                  type="button"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </TogglePassword>
              </InputWrap>
            </Field>

            <FormRow>
              <RememberLabel>
                <input type="checkbox" name="lembrar" />
                Lembrar-me
              </RememberLabel>
              <ForgotPasswordLink as={Link} href="/recuperar-senha">
                Esqueceu sua senha?
              </ForgotPasswordLink>
            </FormRow>

            <input
              {...register("id_sistema")}
              type="hidden"
              name="id_sistema"
              value="2"
            />

            <SubmitButton type="submit" disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </SubmitButton>
          </Form>

          <SecurityNote>
            <FaLock />
            Acesso seguro e protegido — Dados protegidos conforme a LGPD
          </SecurityNote>
        </FormInner>
      </FormPanel>
    </Container>
  );
}
