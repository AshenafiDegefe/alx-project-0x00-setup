// Button.jsx
import React from 'react';

/**
/**
 * A reusable button component.
 * @param {object} props
 * @param {string} props.title - The text to display on the button.
 * @param {string} [props.size='medium'] - The size of the button ('small', 'medium', 'large').
 * @param {string} [props.shape='rounded-md'] - The shape/border-radius ('rounded-sm', 'rounded-md', 'rounded-full').
 * @param {string} [props.className=''] - Additional Tailwind CSS classes for custom styling.
 */
interface ButtonProps {
  title: string;
  size?: 'small' | 'medium' | 'large';
  shape?: 'rounded-sm' | 'rounded-md' | 'rounded-full';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ title, size = 'medium', shape = 'rounded-md', className = '' }) => {
  const baseStyles = 'font-semibold text-white transition duration-300 ease-in-out shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2';

  // 2. Define size styles
  const sizeMap = {
    small: 'px-3 py-1 text-sm',
    medium: 'px-5 py-2 text-base',
    large: 'px-7 py-3 text-lg',
  };

  // 3. Define shape styles
  const shapeMap = {
    'rounded-sm': 'rounded-sm',
    'rounded-md': 'rounded-md',
    'rounded-full': 'rounded-full', // For a pill/oval shape
  };

  // 4. Combine all classes, prioritizing external className for overrides
  const combinedClasses = [
    baseStyles,
    sizeMap[size] || sizeMap.medium, // Fallback to medium
    shapeMap[shape] || shapeMap['rounded-md'], // Fallback to rounded-md
    'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500', // Example color
    className,
  ].join(' ');

  return (
    <button className={combinedClasses}>
      {title}
    </button>
  );
};

export default Button;