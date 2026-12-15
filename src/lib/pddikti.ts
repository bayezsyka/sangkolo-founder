const tautanPddikti = new Map([
    ['universitas bima sakapenta', 'https://pddikti.kemdiktisaintek.go.id/detail-mahasiswa/Z-44qyq2FlqjK-QnTi3uTw-Ra6IrMsJiMM-9Qb4lzxSlcuZzafC7sEBthRzqI8mywkuq1w=='],
    ['universitas diponegoro', 'https://pddikti.kemdiktisaintek.go.id/detail-mahasiswa/W-lc3_9eIhdTzTGhIdVa5PRDBFrm3n--WF2j170B4ku1l-eJAlPzVIIkBx9kX6aTRHWJvw=='],
]);

export function tautanPendidikan(institusi?: string | null) {
    return institusi ? tautanPddikti.get(institusi.trim().toLowerCase()) : undefined;
}
