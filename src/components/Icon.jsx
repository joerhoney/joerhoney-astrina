import React from "react";
import {
  IoArrowBackCircleOutline,
  IoArrowDownCircleOutline,
  IoArrowForwardCircleOutline,
  IoArrowUpCircleOutline,
} from "react-icons/io5";
import { FaCodepen, FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiGravatar, SiStackoverflow } from "react-icons/si";
import {
  SvgArrowSketch,
  SvgCalendarBold,
  SvgExternalLinkBold,
  SvgHamburger,
  SvgMailBold,
} from "./SVGs.jsx";

// Icon name (spaces/dots removed) → icon element. Only the icons the site
// uses; the old Skills icon grid was replaced by a text list.
const iconMap = {
  ArrowBack: <IoArrowBackCircleOutline />,
  ArrowDown: <IoArrowDownCircleOutline />,
  ArrowForward: <IoArrowForwardCircleOutline />,
  ArrowUp: <IoArrowUpCircleOutline />,
  CodePen: <FaCodepen />,
  GitHub: <SiGithub />,
  Gravatar: <SiGravatar />,
  LinkedIn: <FaLinkedin />,
  StackOverflow: <SiStackoverflow />,
  ArrowSketch: <SvgArrowSketch />,
  CalendarBold: <SvgCalendarBold />,
  ExternalLinkBold: <SvgExternalLinkBold />,
  Hamburger: <SvgHamburger />,
  MailBold: <SvgMailBold />,
};

/**
 * <Icon name="GitHub" />             icon + its name as a label
 * <Icon name="Mail" label={false} />  icon only
 * href wraps it in an external link.
 */
const Icon = ({ className, href, label, name, style }) => {
  if (!name) return null;
  const text = label === undefined ? name : label;
  const icon = (
    <div className={`icon ${className ?? ""}`} style={style}>
      {iconMap[name.replace(/\.|\s/g, "")]}
      {text !== false && text !== "false" && <b>{text}</b>}
    </div>
  );
  return href ? (
    <a className="icon-link" href={href} rel="noreferrer" target="_blank">
      {icon}
    </a>
  ) : (
    icon
  );
};

export default Icon;
