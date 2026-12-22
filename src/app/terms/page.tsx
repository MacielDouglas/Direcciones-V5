import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/ui/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Termos de uso do aplicativo Direcciones — gerenciamento de endereços, cartões e reuniões de congregações.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      lastUpdated="22 de dezembro de 2026"
      siblingHref="/privacy"
      siblingLabel="Política de Privacidade"
    >
      <LegalSection title="1. Aceitação dos termos">
        <p>
          Ao acessar ou usar o aplicativo Direcciones (“Direcciones”), você concorda com estes
          Termos de Uso. Se você não concorda com qualquer parte destes termos, não use o
          aplicativo.
        </p>
        <p>
          Se você for menor de 18 anos, o uso do Direcciones está condicionado à autorização do seu
          responsável legal.
        </p>
      </LegalSection>

      <LegalSection title="2. O que é o Direcciones">
        <p>
          O Direcciones é um aplicativo web (PWA) para gerenciar endereços e cartões de territórios
          de uma congregação, cadastrados e organizados por seus membros. O aplicativo também
          oferece um local para administrar reuniões da congregação, incluindo designações e
          escalas, conforme as funcionalidades disponíveis.
        </p>
        <p>
          O acesso é organizado por meio de organizações (congregações). Cada membro pertence a uma
          organização e vê e gerencia os dados de acordo com sua permissão dentro dela.
        </p>
      </LegalSection>

      <LegalSection title="3. Conta e acesso">
        <p>
          O acesso à sua conta é feito por meio de sua conta Google (login social). Você é
          responsável por manter a segurança das suas credenciais e por todas as atividades
          realizadas em sua conta.
        </p>
        <p>
          Para se vincular a uma organização, é necessário um token de acesso (código de 9
          caracteres) emitido pelo administrador dessa organização. O uso do token implica vínculo
          do seu usuário à organização que o emitiu.
        </p>
        <p>
          Avise imediatamente o administrador da sua organização caso suspeite de uso não autorizado
          da sua conta ou do seu token.
        </p>
      </LegalSection>

      <LegalSection title="4. Tokens de acesso">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>O token serve apenas para vincular você a uma organização.</li>
          <li>Não compartilhe seu token com pessoas não autorizadas.</li>
          <li>
            O administrador pode revogar ou renovar tokens a qualquer momento, sem aviso prévio.
          </li>
          <li>
            As ações realizadas por meio do seu usuário e do seu token são de sua responsabilidade.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Suas responsabilidades">
        <p>Você se compromete a:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>fornecer informações verdadeiras e mantê-las atualizadas;</li>
          <li>
            usar o aplicativo apenas para fins lícitos e compatíveis com a finalidade de gestão da
            sua congregação;
          </li>
          <li>
            ao cadastrar endereços ou dados que envolvam informações de terceiros, possuir base
            legal para esse tratamento, conforme a Lei Geral de Proteção de Dados (Lei nº
            13.709/2018);
          </li>
          <li>
            não tentar contornar medidas de segurança nem acessar dados que não lhe pertencem;
          </li>
          <li>não reproduzir, revender ou explorar comercialmente o aplicativo.</li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Propriedade intelectual">
        <p>
          O Direcciones — incluindo marca, código, design, textos e layout — pertence ao responsável
          pelo aplicativo ou a seus licenciantes. Concedemos a você uma licença limitada, não
          exclusiva e revogável para usar o aplicativo conforme estes termos.
        </p>
      </LegalSection>

      <LegalSection title="7. Serviços de terceiros">
        <p>
          O login é realizado por meio do Google. O uso do login social está sujeito aos termos e à
          Política de Privacidade do Google. O aplicativo também depende de provedores de
          infraestrutura (hospedagem e banco de dados) para funcionar.
        </p>
      </LegalSection>

      <LegalSection title="8. Suspensão e encerramento">
        <p>
          Você pode encerrar sua conta e excluir seus dados a qualquer momento pelas opções
          disponíveis no aplicativo.
        </p>
        <p>
          Podemos suspender ou encerrar o acesso de usuários que violem estes termos, a legislação
          aplicável ou os direitos de terceiros, especialmente em caso de uso indevido de tokens ou
          de tratamento irregular de dados pessoais.
        </p>
      </LegalSection>

      <LegalSection title="9. Isenção de responsabilidade">
        <p>
          O Direcciones é fornecido “como está”, sem garantias de disponibilidade ininterrupta ou de
          ausência de erros. As informações cadastradas (endereços, referências, fotos) são
          fornecidas pelos próprios usuários e podem conter imprecisões — confira sempre as
          informações no local antes de agir.
        </p>
        <p>
          O uso do aplicativo e as decisões tomadas com base nele são de responsabilidade do usuário
          e da sua organização.
        </p>
      </LegalSection>

      <LegalSection title="10. Alterações destes termos">
        <p>
          Podemos atualizar estes Termos de Uso periodicamente. A versão vigente estará sempre
          disponível nesta página, com a data da última atualização. O uso continuado do aplicativo
          após alterações constitui aceitação da nova versão.
        </p>
      </LegalSection>

      <LegalSection title="11. Legislação aplicável">
        <p>
          Estes termos são regidos pelas leis da República Federativa do Brasil, incluindo a Lei nº
          13.709/2018 (LGPD). Fica eleito o foro da comarca onde se encontra a sede do responsável
          pelo aplicativo para dirimir eventuais controvérsias, com renúncia a qualquer outro, por
          mais privilegiado que seja.
        </p>
      </LegalSection>

      <LegalSection title="12. Contato">
        <p>
          Para dúvidas sobre estes termos, escreva para{" "}
          <a
            href="mailto:privacidade@direcciones.app"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            privacidade@direcciones.app
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
