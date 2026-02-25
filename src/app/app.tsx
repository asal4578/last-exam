import Title from "../components/title/title";
import Search from "../components/search/search";
import Filter from "../components/filter/filter";
import MyTable from "../table/table";
import type { FilterValues } from "../components/filter/filter";
import { useState } from "react";

const App = () => {
    //berda search bilan filter o'zgarganda state ni o'zam o'zgarib duradi + mytable dan props bilan toza value lar fetch atib olinadi
    const [search, setSearch] = useState("");
    const [country, setCountry] = useState("");
    const [ageMin, setAgeMin] = useState<number | null>(null);
    const [ageMax, setAgeMax] = useState<number | null>(null);
    const handleSearch = (value: string) => {
        setSearch(value);
    };
    const handleFilter = (values: FilterValues) => {
        setCountry(values.country);
        setAgeMin(values.ageMin);
        setAgeMax(values.ageMax);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Title />
            <div className="flex flex-wrap justify-between items-center gap-3 mx-6 mb-6">
                <Search onSearch={handleSearch} />
                <Filter onFilter={handleFilter} />
            </div>
            <MyTable
                filters={{
                    search,
                    country,
                    ageMin,
                    ageMax,
                }}
            />
        </div>
    );
};

export default App;
