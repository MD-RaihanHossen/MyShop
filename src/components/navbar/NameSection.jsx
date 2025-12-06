

const NameSection = () => {
    return (
        <div className="flex items-center gap-3">
            <label
                htmlFor="drawer-menu"
                className="md:hidden text-2xl cursor-pointer"
                onClick={() => setOpen(true)}
            >
                <FiMenu />
            </label>

            <div className="flex items-center gap-1 text-2xl font-semibold">
                <span className="text-black">VanStreet</span>
                <span className="text-orange-500 flex items-center gap-1">
                    BD <FiShoppingBag />
                </span>
            </div>
        </div>
    );
};

export default NameSection;