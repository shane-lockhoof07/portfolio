// The few facts used in more than one place.
export const SITE = {
  name: 'Shane Lockhoof',
  description:
    'Apps Shane Lockhoof builds for a household and runs on a Raspberry Pi, with the source for all of them.',
  email: 'hi@shanelockhoof.com',
  github: 'https://github.com/shane-lockhoof07',
};

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
