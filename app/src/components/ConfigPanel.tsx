import { useAppStore } from '../store/useAppStore';
import { LAYOUT_MODES } from '../constants/constants';
import { TEXT } from '../constants/text.constants';
import { LayoutListIcon, LayoutGridIcon } from './icons/LayoutIcons'

export const ConfigPanel = () => {
    const { themeConfig, updateTheme } = useAppStore();

    return (
        <div className="flex items-center gap-6">
            <div className="flex bg-gray-100/80 p-1 rounded-xl border border-gray-200/50">
                <button
                    onClick={() => updateTheme({ layout: LAYOUT_MODES.LIST })}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${themeConfig.layout === LAYOUT_MODES.LIST ? 'bg-white shadow-md text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    <LayoutListIcon />
                    {TEXT.LAYOUT_LIST}
                </button>
                <button
                    onClick={() => updateTheme({ layout: LAYOUT_MODES.GRID })}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${themeConfig.layout === LAYOUT_MODES.GRID ? 'bg-white shadow-md text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                    <LayoutGridIcon />
                    {TEXT.LAYOUT_GRID}
                </button>
            </div>

            <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
                <input
                    type="color"
                    value={themeConfig.fontColor}
                    onChange={(e) => updateTheme({ fontColor: e.target.value })}
                    className="w-8 h-8 rounded-full border-2 border-white shadow-sm cursor-pointer overflow-hidden ring-1 ring-gray-200"
                />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter leading-none">
                    {TEXT.COLOR_TITLE_PICKER.split(' ').join('\n')}
                </span>
            </div>
        </div>
    );
};

