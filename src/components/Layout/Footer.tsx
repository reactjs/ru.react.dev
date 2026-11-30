/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/*
 * Copyright (c) Facebook, Inc. and its affiliates.
 */

import * as React from 'react';
import NextLink from 'next/link';
import Image from 'next/image';
import cn from 'classnames';
import {ExternalLink} from 'components/ExternalLink';
import {IconFacebookCircle} from 'components/Icon/IconFacebookCircle';
import {IconTwitter} from 'components/Icon/IconTwitter';
import {IconBsky} from 'components/Icon/IconBsky';
import {IconGitHub} from 'components/Icon/IconGitHub';

export function Footer() {
  const socialLinkClasses = 'hover:text-primary dark:text-primary-dark';
  return (
    <footer className={cn('text-secondary dark:text-secondary-dark')}>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-x-12 gap-y-8 max-w-7xl mx-auto">
        <div className="col-span-2 md:col-span-1 justify-items-start mt-3.5">
          <ExternalLink
            href="https://react.foundation/"
            aria-label="React Foundation"
            className="block w-fit">
            <Image
              src="/images/brand/react-foundation-light.svg"
              alt=""
              width={455}
              height={137}
              className="block h-auto w-40 max-w-full dark:hidden"
            />
            <Image
              src="/images/brand/react-foundation-dark.svg"
              alt=""
              width={830}
              height={249}
              className="hidden h-auto w-40 max-w-full dark:block"
            />
          </ExternalLink>

          <div
            className="text-xs text-left rtl:text-right mt-2 pe-0.5"
            dir="ltr">
            Copyright &copy; React a Series of LF Projects, LLC and its
            contributors.
          </div>
          <div
            className="uwu-visible text-xs cursor-pointer hover:text-link hover:dark:text-link-dark hover:underline"
            onClick={() => {
              // @ts-ignore
              window.__setUwu(false);
            }}>
            no uwu plz
          </div>
          <div
            className="uwu-hidden text-xs cursor-pointer hover:text-link hover:dark:text-link-dark hover:underline"
            onClick={() => {
              // @ts-ignore
              window.__setUwu(true);
            }}>
            uwu?
          </div>
          <div className="uwu-visible text-xs">
            Logo by
            <ExternalLink
              className="ms-1"
              href="https://twitter.com/sawaratsuki1004">
              @sawaratsuki1004
            </ExternalLink>
          </div>
        </div>
        <div className="flex flex-col">
           <FooterLink href="/learn" isHeader={true}>
            Изучайте React
          </FooterLink>
          <FooterLink href="/learn/">Быстрый старт</FooterLink>
          <FooterLink href="/learn/installation">Установка</FooterLink>
          <FooterLink href="/learn/describing-the-ui">
            Описание интерфейса
          </FooterLink>
          <FooterLink href="/learn/adding-interactivity">
            Добавление интерактивности
          </FooterLink>
          <FooterLink href="/learn/managing-state">Управление состоянием</FooterLink>
          <FooterLink href="/learn/escape-hatches">Обходные пути</FooterLink>
        </div>
        <div className="flex flex-col">
          <FooterLink href="/reference/react" isHeader={true}>
            Справочник API
          </FooterLink>
          <FooterLink href="/reference/react">API React</FooterLink>
          <FooterLink href="/reference/react-dom">API React DOM</FooterLink>
        </div>
        <div className="md:col-start-2 xl:col-start-4 flex flex-col">
          <FooterLink href="/community" isHeader={true}>
            Сообщество
          </FooterLink>
<<<<<<< HEAD
          <FooterLink href="https://github.com/facebook/react/blob/main/CODE_OF_CONDUCT.md">
            Кодекс поведения
=======
          <FooterLink href="https://github.com/react/react/blob/main/CODE_OF_CONDUCT.md">
            Code of Conduct
>>>>>>> 15653c0f9b95d6c4845e614e5bcc94c7ee2128f6
          </FooterLink>
          <FooterLink href="/community/team">Встреча с командой</FooterLink>
          <FooterLink href="/community/docs-contributors">
            Контрибьюторы документации
          </FooterLink>
          <FooterLink href="/community/acknowledgements">
            Благодарности
          </FooterLink>
        </div>
        <div className="flex flex-col">
         <FooterLink isHeader={true}>Дополнительно</FooterLink>
          <FooterLink href="/blog">Блог</FooterLink>
          <FooterLink href="https://reactnative.dev/">React Native</FooterLink>
<<<<<<< HEAD
          <FooterLink href="https://opensource.facebook.com/legal/privacy">
            Конфиденциальность
          </FooterLink>
          <FooterLink href="https://opensource.fb.com/legal/terms/">
            Условия
=======
          <FooterLink href="https://lfprojects.org/policies/privacy-policy/">
            Privacy
          </FooterLink>
          <FooterLink href="https://lfprojects.org/policies/terms-of-use/">
            Terms
>>>>>>> 15653c0f9b95d6c4845e614e5bcc94c7ee2128f6
          </FooterLink>
          <FooterLink href="https://lfprojects.org/policies/">
            Policies
          </FooterLink>
          <div className="flex flex-row items-center mt-8 gap-x-2">
            <ExternalLink
              aria-label="React на Facebook"
              href="https://www.facebook.com/react"
              className={socialLinkClasses}>
              <IconFacebookCircle />
            </ExternalLink>
            <ExternalLink
              aria-label="React в Twitter"
              href="https://twitter.com/reactjs"
              className={socialLinkClasses}>
              <IconTwitter />
            </ExternalLink>
            <ExternalLink
              aria-label="React на Bluesky"
              href="https://bsky.app/profile/react.dev"
              className={socialLinkClasses}>
              <IconBsky />
            </ExternalLink>
            <ExternalLink
<<<<<<< HEAD
              aria-label="React на Github"
              href="https://github.com/facebook/react"
=======
              aria-label="React on Github"
              href="https://github.com/react/react"
>>>>>>> 15653c0f9b95d6c4845e614e5bcc94c7ee2128f6
              className={socialLinkClasses}>
              <IconGitHub />
            </ExternalLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
  isHeader = false,
}: {
  href?: string;
  children: React.ReactNode;
  isHeader?: boolean;
}) {
  const classes = cn('border-b inline-block border-transparent', {
    'text-sm text-primary dark:text-primary-dark': !isHeader,
    'text-md text-secondary dark:text-secondary-dark my-2 font-bold': isHeader,
    'hover:border-gray-10': href,
  });

  if (!href) {
    return <div className={classes}>{children}</div>;
  }

  if (href.startsWith('https://')) {
    return (
      <div>
        <ExternalLink href={href} className={classes}>
          {children}
        </ExternalLink>
      </div>
    );
  }

  return (
    <div>
      <NextLink href={href} className={classes}>
        {children}
      </NextLink>
    </div>
  );
}
