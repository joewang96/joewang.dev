import React from 'react';
import { ArrowSquareOutIcon } from '@phosphor-icons/react';
import BaseButton from './BaseButton';

const ButtonLink = (props) => (
  <BaseButton {...props} as="a" icon={ArrowSquareOutIcon} />
);

export default ButtonLink;
