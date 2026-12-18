var SEARCH_INDEX = [
["pem","mod","","Reading and writing PEM (RFC 7468), with the API of Rust's pem crate.","pem/index.html"],
["PemError","enum","pem","The error returned when PEM input cannot be read.","pem/enum.PemError.html"],
["Pem","struct","pem","A PEM block: its tag (such as \"CERTIFICATE\") and its decoded contents.","pem/struct.Pem.html"],
["new","method","pem::Pem","Creates a block with the given tag and contents.","pem/struct.Pem.html#method.new"],
["tag","method","pem::Pem","Returns the block's tag, the text after BEGIN  (such as \"CERTIFICATE\").","pem/struct.Pem.html#method.tag"],
["contents","method","pem::Pem","Returns the block's decoded contents.","pem/struct.Pem.html#method.contents"],
["into_contents","method","pem::Pem","Consumes the block, returning its decoded contents.","pem/struct.Pem.html#method.into_contents"],
["parse","fn","pem","Parses the first PEM block in input.","pem/fn.parse.html"],
["parse_many","fn","pem","Parses every PEM block in input, in order.","pem/fn.parse_many.html"],
["encode","fn","pem","Encodes a block as PEM text: 64 base64 characters a line, with \"\\r\\n\" line ends (as the crate's default).","pem/fn.encode.html"],
["encode_many","fn","pem","Encodes every block as PEM text, one after the other (see encode).","pem/fn.encode_many.html"],
];
