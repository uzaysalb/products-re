import React from 'react'
interface Props {
    value: string;
    onChange: (value: string) => void;
}

const SearchBox = ({value, onChange}: Props) => {
  return (
    <div>
      <input value={value} 
      onChange={(e) => onChange(e.target.value)} 
      placeholder='Ürün ara'
      />
    </div>
  )
}

export default SearchBox
