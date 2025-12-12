import { useState } from 'react';
import { CategoryFilter } from '../CategoryFilter';

export default function CategoryFilterExample() {
  const [selected, setSelected] = useState('All');
  return (
    <CategoryFilter
      selectedCategory={selected}
      onCategoryChange={(cat) => {
        setSelected(cat);
        console.log('Category:', cat);
      }}
    />
  );
}
