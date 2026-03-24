import savetheDateImg from '../../assets/savethedate.webp';

export const SaveTheDate = () => {
    return (
        <>
            <section className="w-full flex justify-center px-4">
                <img src={savetheDateImg} alt="save the date" className="w-full max-w-sm sm:max-w-md h-auto" />
            </section>
        </>
    );
};
