import Laptop from "../devices/Laptop.tsx";
import Phone from "../devices/Phone.tsx";
import Recording from "../devices/Recording.tsx";
import film from "../../assets/studio/website.webm";
import picture from "../../assets/studio/website.webp";
import phoneFilm from "../../assets/studio/website-phone.webm";
import phonePicture from "../../assets/studio/website-phone.webp";

function WebsiteModel({ name }: { name: string }) {
  return (
    <div className="grid w-full max-w-[max(1130px,min(1360px,(100svh-224px)/0.58))] items-center [--front:clamp(130px,90px+14%,270px)]">
      <div className="col-start-1 row-start-1 w-[calc(100%-0.35*var(--front))]">
        <Laptop isBare>
          <Recording
            film={film}
            picture={picture}
            alt={`The ${name} on a laptop`}
          />
        </Laptop>
      </div>
      <div className="isolate col-start-1 row-start-1 w-(--front) justify-self-end">
        <Phone isBare>
          <Recording film={phoneFilm} picture={phonePicture} alt="" />
        </Phone>
      </div>
    </div>
  );
}

export default WebsiteModel;
