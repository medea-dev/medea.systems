import { m } from "./paraglide/messages";

export const socialLinks = {
  github: 'https://github.com/medea-dev',
  discord: 'https://discord.gg/Gk3UUKnp5r',
  rfds: 'https://rfd.medea.systems/',
};

export const headerLinks = () => [
  {
    name: m.shell_header_home(),
    link: "/",
  },
  {
    name: m.shell_header_community(),
    children: [
      {
        name: m.shell_header_community__discord__title(),
        link: socialLinks.discord,
        description: m.shell_header_community__discord__description(),
      },
      {
        name: m.shell_header_community__rfd__title(),
        link: socialLinks.rfds,
        description: m.shell_header_community__rfd__description(),
      },
    ]
  },
];
