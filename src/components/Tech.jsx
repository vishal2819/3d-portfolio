/* eslint-disable no-unused-vars */
import React from 'react';
import { SectionWrapper } from '../hoc';
import { technologies } from '../constants';
import SimpleTechIcon from './SimpleTechIcon';

const Tech = () => {
  return (
    <div className="flex flex-row flex-wrap justify-center gap-10">
      {technologies.map((technology, index) => (
        <SimpleTechIcon
          key={technology.name}
          icon={technology.icon}
          name={technology.name}
          index={index}
        />
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");