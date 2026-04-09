'use client';

import { sendGAEvent } from '@next/third-parties/google';
import * as Sentry from '@sentry/react';
import LogRocket from 'logrocket';

import { GA_ID, isProd, LOG_ROCKET_ID, SENTRY_DSN } from '@/constants';

import packageJson from '../../package.json';

import { IUser } from '@/types';

const version = `v:${packageJson.version}`;
console.info(version);

if (isProd && LOG_ROCKET_ID && typeof window !== 'undefined') {
  LogRocket.init(LOG_ROCKET_ID, {
    release: version,
  });
}

function isUserAlreadyIdentified() {
  return sessionStorage.getItem('isUserIdentified') === 'true';
}

const identifyLogRocket = (user: IUser) => {
  if (LOG_ROCKET_ID && typeof window !== 'undefined') {
    if (!isUserAlreadyIdentified()) {
      LogRocket.identify(user.uuid, {
        name: `${user.first_name} ${user.last_name}`,
        email: user?.email,
      });
      sessionStorage.setItem('isUserIdentified', 'true');
    }
  }
};

const identifyGA = (user: IUser) => {
  if (GA_ID && typeof window !== 'undefined') {
    sendGAEvent('set', 'user_data', {
      email: user.email,
      address: {
        first_name: user.first_name,
        last_name: user.last_name,
      },
    });
  }
};

if (isProd && SENTRY_DSN && typeof window !== 'undefined') {
  Sentry.init({
    beforeSend(event) {
      const logRocketSession = LogRocket.sessionURL;
      if (logRocketSession !== null) {
        if (!event.extra) {
          event.extra = {};
        }
        event.extra['LogRocket'] = logRocketSession;
      }
      return event;
    },
    dsn: SENTRY_DSN,
  });
}

const trackEvent = (
  event: string,
  data?: {
    [key: string]:
      | string
      | number
      | boolean
      | string[]
      | number[]
      | boolean[]
      | undefined;
  },
) => {
  if (isProd && typeof window !== 'undefined') {
    LogRocket.track(event, data);
  }
};

export { LogRocket, Sentry, identifyLogRocket, identifyGA, trackEvent };
