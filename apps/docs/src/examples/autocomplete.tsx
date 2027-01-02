import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@wheelshed/ui/autocomplete";
import { Search } from "lucide-react";

const cities = ["Amsterdam", "Barcelona", "Berlin", "London", "Shanghai", "Singapore", "Tokyo"];

export default function CityInput() {
  return (
    <Autocomplete items={cities}>
      <AutocompleteInputGroup className="max-w-72">
        <Search size={16} className="me-1 text-ws-muted" />
        <AutocompleteInput aria-label="城市" placeholder="搜索或输入城市…" />
        <AutocompleteClear aria-label="清空" />
      </AutocompleteInputGroup>
      <AutocompletePopup>
        <AutocompleteEmpty>没有匹配的城市，可保留输入值。</AutocompleteEmpty>
        <AutocompleteList>
          {(city: string) => (
            <AutocompleteItem key={city} value={city}>
              {city}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  );
}
