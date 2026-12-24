import { useId, useState } from "react";
import {
  FaFacebook,
  FaLinkedin,
  FaXTwitter,
  FaGooglePlay,
  FaAppStoreIos,
  FaWhatsapp,
} from "react-icons/fa6";
import {
  FcGoogle,
  FcCalendar,
  FcVideoCall,
  FcPhone,
  FcBusinessContact,
  FcGlobe,
} from "react-icons/fc";
import { ChevronDown } from "lucide-react";
import { types } from "./data";
import { Modal } from "./ui";
const social: Record<string, typeof FaFacebook> = {
  linkedin: FaLinkedin,
  x: FaXTwitter,
  googleplay: FaGooglePlay,
  appstore: FaAppStoreIos,
  review: FcGoogle,
  gps: FcGlobe,
  event: FcCalendar,
  meeting: FcVideoCall,
  phone: FcPhone,
  mecard: FcBusinessContact,
};
export function Artwork({ id, size = 37 }: { id: string; size?: number }) {
  const gradient = "g" + useId().replace(/[^a-z0-9]/gi, ""),
    fill = "url(#" + gradient + ")";
  const wrap = (nodes: React.ReactNode, from = "#9882ff", to = "#5121dc") => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2=".4" y2="1">
          <stop stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      {nodes}
    </svg>
  );
  switch (id) {
    case "upi":
      return wrap(
        <>
          <g
            transform="translate(5 0) skewX(-12)"
            fill="none"
            stroke="#4b4f55"
            strokeWidth="3.3"
          >
            <path d="M3 15V28Q3 32 7 32H11Q15 32 15 28V15M20 33V17H28Q32 17 32 21T28 25H20M36 15V33" />
          </g>
          <path fill="#f68421" d="M42 12L48 24L37 36Z" />
          <path fill="#159559" d="M38 12L44 24L33 36Z" />
        </>,
      );
    case "website":
      return wrap(
        <>
          <circle cx="21.5" cy="21.5" r="18.5" fill={fill} />
          <g fill="none" stroke="#fff" strokeWidth="1.9" opacity=".94">
            <ellipse cx="21.5" cy="21.5" rx="8.5" ry="17.6" />
            <path d="M4 21.5H39M8 10Q21 16 35 10M8 33Q21 27 35 33" />
          </g>
          <path
            d="M24 23L45 31L37 34L44 42L39 46L32 37L28 44Z"
            fill="#30217a"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </>,
      );
    case "whatsapp":
      return wrap(
        <>
          <rect x="3" y="3" width="42" height="42" rx="12" fill={fill} />
          <FaWhatsapp x="7" y="7" size={34} color="white" />
        </>,
        "#53e979",
        "#04ac4f",
      );
    case "wifi":
      return wrap(
        <>
          <rect x="3" y="3" width="42" height="42" rx="12" fill={fill} />
          <path
            d="M9 19Q24 6 39 19M14 25Q24 16 34 25M19 30Q24 26 29 30"
            strokeWidth="3.4"
            strokeLinecap="round"
            stroke="white"
            fill="none"
          />
          <circle cx="24" cy="35" r="2.2" fill="white" />
        </>,
        "#44c5ff",
        "#1164f3",
      );
    case "vcard":
      return wrap(
        <>
          <rect x="2" y="8" width="44" height="33" rx="7" fill={fill} />
          <circle cx="16" cy="21" r="5" fill="white" />
          <path d="M7 34Q8 27 16 27T25 34Z" fill="white" />
          <path
            d="M28 19H40M28 25H38M28 31H35"
            fill="none"
            stroke="white"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <rect x="17" y="4" width="14" height="8" rx="3" fill="#a35412" />
        </>,
        "#ffc561",
        "#f3741a",
      );
    case "email":
      return wrap(
        <>
          <rect x="2" y="5" width="44" height="38" rx="10" fill={fill} />
          <rect x="8" y="13" width="32" height="23" rx="4" fill="white" />
          <path
            d="M9 15L22 25Q24 26.5 26 25L39 15M9 34L19 24M39 34L29 24"
            stroke="#228cef"
            strokeWidth="2.6"
            fill="none"
            strokeLinejoin="round"
          />
        </>,
        "#60ceff",
        "#0965ed",
      );
    case "sms":
      return wrap(
        <>
          <rect x="2" y="2" width="44" height="44" rx="12" fill={fill} />
          <path
            d="M24 10C15 10 8 15.5 8 22.8Q8 29 15 33Q15 36 11 39Q18 38 21 35C32 36 40 30 40 22.8S33 10 24 10"
            fill="white"
          />
          {[16, 24, 32].map((x) => (
            <circle key={x} cx={x} cy="23" r="2.4" fill="#26c866" />
          ))}
        </>,
        "#70ed79",
        "#0ebc48",
      );
    case "location":
      return wrap(
        <>
          <path
            fill="#34a853"
            d="M24 46Q22 46 20 40C17 34 8 27 8 17A16 16 0 0 1 40 17C40 27 31 34 28 40Q26 46 24 46"
          />
          <path
            fill="#4285f4"
            d="M8 17A16 16 0 0 1 14 4.5L25 16L10 25Q8 21 8 17"
          />
          <path fill="#ea4335" d="M13 5.4A16 16 0 0 1 32 3.1L22 15Z" />
          <path fill="#fbbc04" d="M9.2 23L19 12L28 21L15 32Q11 27 9.2 23" />
          <path fill="#1a73e8" d="M19 12L30.5 2.4Q36 4.6 38.5 10L28 21Z" />
          <circle cx="24" cy="17" r="6.2" fill="white" />
        </>,
      );
    case "youtube":
      return wrap(
        <>
          <path
            d="M24 8C3 8 1 8 1 24S3 40 24 40S47 40 47 24S45 8 24 8"
            fill="#ff0033"
          />
          <path d="M19 16L33 24L19 32Z" fill="white" />
        </>,
      );
    case "facebook":
      return wrap(
        <>
          <circle fill={fill} cx="24" cy="24" r="22" />
          <path
            fill="white"
            d="M27.5 46V29H33L34 22H27.5V18Q27.5 14.6 31 14.6H34V8.5Q31 8 28 8Q20 8 20 17.5V22H14V29H20V46Z"
          />
        </>,
        "#219bff",
        "#0960ed",
      );
    case "social":
      return wrap(
        <>
          <path
            d="M17 24L31 15M17 24L31 33"
            stroke="#7455df"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="11" cy="24" r="9" fill={fill} />
          <circle cx="35" cy="11" r="9" fill="#ff517f" />
          <circle cx="35" cy="37" r="9" fill="#2187ff" />
          <path
            d="M7 22Q8 19 11 19M31 9Q32 6 35 6M31 35Q32 32 35 32"
            fill="none"
            stroke="#fff"
            strokeOpacity=".63"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </>,
      );
    case "text":
    case "pdf":
      return wrap(
        <>
          <path
            d="M12 3H29L41 15V39Q41 45 35 45H12Q6 45 6 39V9Q6 3 12 3"
            fill={fill}
          />
          <path d="M29 3V12Q29 15 32 15H41" fill="#ffffff99" />
          {id === "pdf" ? (
            <text
              x="24"
              y="34"
              fontFamily="Arial"
              fontSize="14"
              fontWeight="900"
              fill="white"
              textAnchor="middle"
            >
              PDF
            </text>
          ) : (
            <path
              d="M13 20V17H33V20M23 18V36M18 36H28"
              stroke="white"
              strokeWidth="3.5"
              fill="none"
            />
          )}
        </>,
        id === "pdf" ? "#ff7772" : "#ff8ad5",
        id === "pdf" ? "#dc222e" : "#bc2999",
      );
    case "instagram":
      return wrap(
        <>
          <rect x="3" y="3" width="42" height="42" rx="12" fill={fill} />
          <rect
            x="10"
            y="10"
            width="28"
            height="28"
            rx="8"
            stroke="white"
            fill="none"
            strokeWidth="3"
          />
          <circle
            cx="24"
            cy="24"
            r="7"
            fill="none"
            stroke="white"
            strokeWidth="3"
          />
          <circle cx="32" cy="16" r="2" fill="white" />
        </>,
        "#7632db",
        "#fd572a",
      );
    default:
      const Icon = social[id] || types[id][1];
      return <Icon size={size * 0.86} color={types[id][2]} />;
  }
}
export function TypePicker({
  id,
  choose,
}: {
  id: string;
  choose: (s: string) => void;
}) {
  const [open, show] = useState(false),
    [query, search] = useState("");
  return (
    <>
      <button
        className="btn typepick"
        aria-label={"QR type · " + types[id][0]}
        onClick={() => show(true)}
      >
        <Artwork id={id} size={30} />
        {types[id][0]}
        <ChevronDown />
      </button>
      {open && (
        <Modal title="Choose a QR type" close={() => show(false)}>
          <input
            placeholder="Search destinations"
            aria-label="Search destinations"
            autoFocus
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <div className="two choices">
            {Object.entries(types)
              .filter(([key, [name]]) =>
                (key + " " + name).toLowerCase().includes(query.toLowerCase()),
              )
              .map(([key, [name]]) => (
                <button
                  className="panel"
                  key={key}
                  aria-pressed={id === key}
                  onClick={() => {
                    choose(key);
                    show(false);
                    search("");
                  }}
                >
                  <Artwork id={key} size={30} />
                  {name}
                </button>
              ))}
          </div>
        </Modal>
      )}
    </>
  );
}
