import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/ui/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de privacidade do aplicativo Direcciones, em conformidade com a LGPD (Lei nº 13.709/2018).",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      lastUpdated="22 de dezembro de 2026"
      siblingHref="/terms"
      siblingLabel="Termos de Uso"
    >
      <LegalSection title="1. Introdução">
        <p>
          Esta Política de Privacidade descreve como o aplicativo Direcciones (“Direcciones”)
          coleta, usa, compartilha e protege seus dados pessoais, em conformidade com a Lei Geral de
          Proteção de Dados Pessoais — Lei nº 13.709/2018 (“LGPD”).
        </p>
        <p>
          Para qualquer assunto relacionado a dados pessoais, o contato do responsável pelo
          tratamento e do encarregado é{" "}
          <a
            href="mailto:privacidade@direcciones.app"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            privacidade@direcciones.app
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Dados que coletamos">
        <p>Coletamos apenas os dados necessários para o funcionamento do aplicativo:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Conta (Google):</strong> nome, endereço de e-mail e imagem de perfil, obtidos
            por meio do login social.
          </li>
          <li>
            <strong>Vínculo organizacional:</strong> nome da congregação (organização), papel do
            usuário (membro ou administrador) e token de acesso utilizado para ingressar.
          </li>
          <li>
            <strong>Endereços e cartões:</strong> rua, número, complemento, referências, posição
            geográfica (quando informada) e fotos cadastradas por você.
          </li>
          <li>
            <strong>Reuniões:</strong> informações de designações, participantes e escalas, quando
            as funcionalidades de reuniões estiverem disponíveis.
          </li>
          <li>
            <strong>Dados técnicos:</strong> sessão de login (cookie), preferências do aplicativo
            (armazenamento local), registros de erro e service worker utilizado para o modo offline.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Finalidades e bases legais">
        <p>Tratamos seus dados para:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Executar o contrato</strong> — fornecer sua conta, permitir o cadastro de
            endereços e cartões e organizar as reuniões da congregação (art. 7º, V, da LGPD);
          </li>
          <li>
            <strong>Consentimento</strong> — quando você autoriza expressamente um tratamento
            específico, inclusive de dados de terceiros que você cadastra (art. 7º, I);
          </li>
          <li>
            <strong>Legítimo interesse</strong> — segurança do serviço, prevenção a fraude, melhoria
            do aplicativo e comunicações operacionais (art. 7º, IX);
          </li>
          <li>
            <strong>Cumprimento de obrigação legal</strong> — quando exigido por autoridade
            competente (art. 7º, II).
          </li>
        </ul>
        <p>
          Seguimos os princípios da LGPD (art. 6º): finalidade, necessidade, transparência,
          segurança e não discriminação — coletamos apenas o que é necessário para cada finalidade.
        </p>
      </LegalSection>

      <LegalSection title="4. Compartilhamento de dados">
        <p>Seus dados podem ser compartilhados, exclusivamente para operar o aplicativo, com:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Google</strong> — para autenticação, conforme a Política de Privacidade do
            Google;
          </li>
          <li>
            <strong>Provedores de infraestrutura</strong> — hospedagem e banco de dados, sob
            contratos que exigem proteção dos dados;
          </li>
          <li>
            <strong>Administradores da sua organização</strong> — que gerenciam membros, tokens e
            conteúdos conforme suas permissões no aplicativo;
          </li>
          <li>
            <strong>Autoridades</strong> — quando exigido por lei ou por ordem judicial.
          </li>
        </ul>
        <p>
          <strong>Não vendemos seus dados pessoais</strong> e não os usamos para publicidade de
          terceiros.
        </p>
      </LegalSection>

      <LegalSection title="5. Transferência internacional">
        <p>
          Alguns de nossos provedores (como o Google e serviços de infraestrutura) podem operar fora
          do Brasil. Nesses casos, a transferência é realizada com salvaguardas contratuais
          adequadas, conforme os arts. 33 a 36 da LGPD.
        </p>
      </LegalSection>

      <LegalSection title="6. Retenção e eliminação">
        <p>
          Seus dados são mantidos enquanto sua conta estiver ativa. Ao excluir sua conta pelo
          aplicativo, seus dados pessoais são eliminados ou anonimizados em prazo razoável, exceto
          quando houver obrigação legal de conservação (por exemplo, registros exigidos por
          autoridade) ou necessidade de backups por período curto.
        </p>
        <p>
          Endereços e cartões cadastrados pertencem à organização; a exclusão da conta do membro não
          remove automaticamente o conteúdo da congregação, que permanece sob responsabilidade do
          administrador.
        </p>
      </LegalSection>

      <LegalSection title="7. Segurança da informação">
        <p>
          Adotamos medidas técnicas e organizacionais para proteger seus dados: comunicação
          criptografada (HTTPS), autenticação por terceiros confiável, isolamento de dados por
          organização e acesso restrito ao banco de dados. Nenhuma forma de transmissão ou
          armazenamento é totalmente segura, mas trabalhamos para reduzir riscos continuamente (art.
          46 da LGPD).
        </p>
      </LegalSection>

      <LegalSection title="8. Seus direitos como titular">
        <p>Nos termos do art. 18 da LGPD, você tem direito a:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>confirmar a existência de tratamento dos seus dados;</li>
          <li>acessar os dados;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>solicitar anonimização, bloqueio ou eliminação de dados desnecessários;</li>
          <li>solicitar a portabilidade dos dados a outro fornecedor;</li>
          <li>eliminar dados tratados com consentimento;</li>
          <li>obter informação sobre compartilhamento com outros controladores;</li>
          <li>revogar o consentimento a qualquer momento;</li>
          <li>opor-se a tratamento realizado com fundamento em legítimo interesse.</li>
        </ul>
      </LegalSection>

      <LegalSection title="9. Como exercer seus direitos">
        <p>
          Envie sua solicitação para{" "}
          <a
            href="mailto:privacidade@direcciones.app"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            privacidade@direcciones.app
          </a>
          , informando o que deseja exercer. Responderemos em até 15 dias (art. 19 da LGPD), podendo
          solicitar confirmação da sua identidade para proteger seus dados.
        </p>
      </LegalSection>

      <LegalSection title="10. Encarregado (DPO)">
        <p>
          Nos termos do art. 41 da LGPD, indicamos como encarregado pelo tratamento de dados
          pessoais o contato{" "}
          <a
            href="mailto:privacidade@direcciones.app"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            privacidade@direcciones.app
          </a>
          , responsável por receber comunicações de titulares e da Autoridade Nacional de Proteção
          de Dados (ANPD).
        </p>
      </LegalSection>

      <LegalSection title="11. Crianças e adolescentes">
        <p>
          O Direcciones não é voltado especificamente a crianças. O tratamento de dados de menores
          observa seu melhor interesse (art. 14 da LGPD) e ocorre mediante autorização do
          responsável legal e sob supervisão da organização (congregação) da qual o menor faça
          parte.
        </p>
      </LegalSection>

      <LegalSection title="12. Cookies e tecnologias semelhantes">
        <p>
          Usamos cookies e armazenamento local apenas para: manter sua sessão iniciada, guardar
          preferências (como tema claro/escuro) e permitir o funcionamento do modo offline (service
          worker).{" "}
          <strong>Não usamos cookies de publicidade ou de rastreamento de terceiros.</strong>
        </p>
      </LegalSection>

      <LegalSection title="13. Alterações desta política">
        <p>
          Podemos atualizar esta política para refletir mudanças no aplicativo ou na legislação. A
          versão vigente estará sempre disponível nesta página, com a data da última atualização.
          Alterações relevantes serão comunicadas pelo aplicativo ou por e-mail quando apropriado.
        </p>
      </LegalSection>

      <LegalSection title="14. Contato">
        <p>
          Dúvidas sobre privacidade e proteção de dados:{" "}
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
