import React from 'react';
import { MdChevronRight } from 'react-icons/md';

const Breadcrumb = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm text-paynes-gray mb-6">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <span
            className={`${
              index === items.length - 1
                ? 'text-hunter-green font-medium'
                : 'hover:text-paynes-gray cursor-pointer'
            }`}
          >
            {item}
          </span>
          {index < items.length - 1 && (
            <MdChevronRight className="w-4 h-4 text-light-gray" />
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;
