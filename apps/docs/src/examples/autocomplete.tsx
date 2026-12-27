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

export default function CityInput({ zh = false } = {}) {
  return (
    <Autocomplete items={cities}>
      <AutocompleteInputGroup className="max-w-72">
        <Search size={16} className="me-1 text-ws-muted" />
        <AutocompleteInput
          aria-label={zh ? "城市" : "City"}
          placeholder={zh ? "搜索或输入城市…" : "Find or enter a city…"}
        />
        <AutocompleteClear aria-label={zh ? "清空" : "Clear"} />
      </AutocompleteInputGroup>
      <AutocompletePopup>
        <AutocompleteEmpty>
          {zh ? "没有匹配的城市，可保留输入值。" : "No match. You can keep this value."}
        </AutocompleteEmpty>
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
