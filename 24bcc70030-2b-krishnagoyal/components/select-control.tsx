"use client"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SelectOption } from "@/types"

type SelectControlProps = {
  selectLabel: string
  value: string
  onValueChange: (value: string) => void
  options: SelectOption[]
  groupLabel: string
  placeholder: string
}

export default function SelectControl({
  selectLabel,
  value,
  onValueChange,
  options,
  groupLabel,
  placeholder,
}: SelectControlProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-lg font-medium">{selectLabel}</span>

      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="w-[200px] bg-white h-12 text-lg">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>{groupLabel}</SelectLabel>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
