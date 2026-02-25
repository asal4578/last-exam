import { Input } from "antd";
import { useRef, useState } from "react";
import { SearchOutlined } from "@ant-design/icons";

interface SearchProps {
    // parent elementa search value lari gitadi
    onSearch: (value: string) => void;
}

const Search = ({ onSearch }: SearchProps) => {
    const [value, setValue] = useState("");

    // berda debounce uchun timeout bo'ladi har safar toza harf giritilganda ko'nasi o'chb getadi
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setValue(val);

        // shu ko'na timerni bekor atsh shu joyda bo'ladi
        if (timer.current) clearTimeout(timer.current);

        // har safar toza harf giritilganda 400ms dan keyn search natijasi chqadi
        timer.current = setTimeout(() => {
            onSearch(val);
        }, 400);
    };

    return (
        <Input
            value={value}
            onChange={handleChange}
            placeholder="Search username or name"
            prefix={<SearchOutlined className="text-gray-400" />}
            allowClear
            onClear={() => {
                setValue("");
                onSearch("");
            }}
            className="w-64 rounded-lg"
        />
    );
};

export default Search;
