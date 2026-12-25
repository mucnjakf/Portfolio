import { LuArrowUpRight } from "react-icons/lu";
import CertificateDrawing from "./CertificateDrawing.tsx";
import LineIcon from "../display/LineIcon.tsx";
import PageLink from "../navigation/PageLink.tsx";
import type { Certificate } from "../../types/certificate.ts";

function EducationCertificate({
  certificate,
  isSigned,
}: {
  certificate: Certificate;
  isSigned: boolean;
}) {
  return (
    <PageLink
      href={certificate.link}
      className="group act grid h-full grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_1fr_auto] gap-x-4 gap-y-1.5 px-pad pt-7 pb-[30px]"
    >
      <CertificateDrawing isSigned={isSigned} />
      <LineIcon icon={LuArrowUpRight} size={20} move="out" />
      <h4 className="col-span-2 text-lg font-medium">{certificate.name}</h4>
      <p className="col-span-2 pt-2.5 text-xs text-graphite">
        {certificate.issuer}
      </p>
    </PageLink>
  );
}

export default EducationCertificate;
