import { InputNumber, Button, Popover, Select } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import { useState } from "react";

// Tartib variantlari
const ORDER_OPTIONS = [
    { value: "", label: "— Tartiblash yo'q —" },
    { value: "asc", label: "↑ Kamdan ko'pga" },
    { value: "desc", label: "↓ Ko'pdan kamga" },
];

export interface FilterValues {
    skillsMin: number | null;
    skillsMax: number | null;
    skillsOrder: "asc" | "desc" | "";

    kepcoinMin: number | null;
    kepcoinMax: number | null;
    kepcoinOrder: "asc" | "desc" | "";
}

const DEFAULT: FilterValues = {
    skillsMin: null,
    skillsMax: null,
    skillsOrder: "",
    kepcoinMin: null,
    kepcoinMax: null,
    kepcoinOrder: "",
};

interface FilterProps {
    onFilter: (values: FilterValues) => void;
}

const Filter = ({ onFilter }: FilterProps) => {
    // aply bosilmayincha jadval o'zgarmidi
    const [values, setValues] = useState<FilterValues>(DEFAULT);
    const activeCount = [
        values.skillsMin,
        values.skillsMax,
        values.skillsOrder,
        values.kepcoinMin,
        values.kepcoinMax,
        values.kepcoinOrder,
    ].filter(Boolean).length;

    const set = <K extends keyof FilterValues>(key: K, val: FilterValues[K]) => {
        setValues((prev) => ({ ...prev, [key]: val }));
    };

    // apply ni parent componenta yuvarsh
    const handleApply = () => {
        onFilter(values);
    };

    // reset state dagi value larni yo'qatadi
    const handleReset = () => {
        setValues(DEFAULT);
        onFilter(DEFAULT);
    };

    const FilterPanel = (
        <div className="w-72 space-y-5">

            {/* skills filteri*/}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    🎯 Ko'nikmalar (Skills Rating)
                </p>

                {/* ko'pdan kama/kamdan ko'pa*/}
                <div className="flex items-center gap-2 mb-2">
                    <InputNumber
                        value={values.skillsMin}
                        onChange={(val) => set("skillsMin", val)}
                        placeholder="min"
                        min={0}
                        max={values.skillsMax ?? 100}
                        step={0.1}
                        className="flex-1"
                    />
                    <span className="text-gray-400">—</span>
                    <InputNumber
                        value={values.skillsMax}
                        onChange={(val) => set("skillsMax", val)}
                        placeholder="max"
                        min={values.skillsMin ?? 0}
                        max={100}
                        step={0.1}
                        className="flex-1"
                    />
                </div>

                <Select
                    value={values.skillsOrder}
                    onChange={(val) => set("skillsOrder", val)}
                    options={ORDER_OPTIONS}
                    className="w-full"
                />
            </div>

            <div className="border-t border-gray-100" />

            {/* keepcoin ni filteri */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    💰 Kepcoin
                </p>

                <div className="flex items-center gap-2 mb-2">
                    <InputNumber
                        value={values.kepcoinMin}
                        onChange={(val) => set("kepcoinMin", val)}
                        placeholder="min"
                        min={0}
                        max={values.kepcoinMax ?? undefined}
                        className="flex-1"
                    />
                    <span className="text-gray-400">—</span>
                    <InputNumber
                        value={values.kepcoinMax}
                        onChange={(val) => set("kepcoinMax", val)}
                        placeholder="max"
                        min={values.kepcoinMin ?? 0}
                        className="flex-1"
                    />
                </div>

                {/*asc keepcoin kamdan ko'pa
                desc keepcoin ko'pdan kama*/}
                <Select
                    value={values.kepcoinOrder}
                    onChange={(val) => set("kepcoinOrder", val)}
                    options={ORDER_OPTIONS}
                    className="w-full"
                />
            </div>

            <div className="flex gap-2 pt-1 border-t border-gray-100">
                <Button type="primary" onClick={handleApply} className="flex-1">
                    Apply
                </Button>
                <Button onClick={handleReset} className="flex-1">
                    Reset
                </Button>
            </div>
        </div>
    );

    return (
        <Popover
            content={FilterPanel}
            title="Filtrlar"
            trigger="click"
            placement="bottomRight"
        >
            <Button icon={<FilterOutlined />} className="relative">
                Filter
                {/* ishlab durgan filterlar sonini qzl atb chiqaradi */}
                {activeCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                        {activeCount}
                    </span>
                )}
            </Button>
        </Popover>
    );
};

export default Filter;
