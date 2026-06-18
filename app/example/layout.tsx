export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <section>
            <div className="border-2">Example Header</div>
            {children}
            <div className="border-2">Example Footer</div>
        </section>
    );
}