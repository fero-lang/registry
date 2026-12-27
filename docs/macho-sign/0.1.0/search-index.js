var SEARCH_INDEX = [
["macho_sign","mod","","Pure-Fero Mach-O 64-bit ad-hoc SHA-256 code signer for macOS (Apple Silicon & Intel).","macho_sign/index.html"],
["MachoSignError","enum","macho_sign","Error returned while parsing or ad-hoc signing a Mach-O binary.","macho_sign/enum.MachoSignError.html"],
["Result","type","macho_sign","Result alias for Mach-O signing operations.","macho_sign/type.Result.html"],
["BundleHashes","struct","macho_sign","Optional bundle metadata digests embedded into CodeDirectory special slots (-1 for Info.plist and -3 for _CodeSignature/CodeResources).","macho_sign/struct.BundleHashes.html"],
["MachoSigner","struct","macho_sign","Pure-Fero Mach-O 64-bit ad-hoc code signer.","macho_sign/struct.MachoSigner.html"],
["is_macho64","method","macho_sign::MachoSigner","Returns true if data starts with a little-endian 64-bit Mach-O magic (MH_MAGIC_64).","macho_sign/struct.MachoSigner.html#method.is_macho64"],
["adhoc_sign","method","macho_sign::MachoSigner","Applies a pure-Fero ad-hoc SHA-256 code signature to a standalone 64-bit Mach-O binary.","macho_sign/struct.MachoSigner.html#method.adhoc_sign"],
["adhoc_sign_bundle","method","macho_sign::MachoSigner","Applies a pure-Fero ad-hoc SHA-256 code signature to a 64-bit Mach-O binary inside a macOS .app bundle, binding Contents/Info.plist and Contents/_CodeSignatu...","macho_sign/struct.MachoSigner.html#method.adhoc_sign_bundle"],
];
