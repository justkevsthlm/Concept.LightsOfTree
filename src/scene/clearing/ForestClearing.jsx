import './clearing.css';

const leftFirs = String.raw`     ^
    / \         ^
   /   \       / \
  /_____\     /___\
   /   \       / \
  /     \     /   \       ^
 /_______\   /_____\     /_\
     |          |       /___\
                          |`;

const rightFirs = String.raw`                  ^
       ^         / \
      / \       /   \
     /___\     /_____\
      / \       /   \
 ^   /   \     /     \
/_\ /_____\   /_______\
 |     |          |`;

const snowbank = String.raw`      __..----..__                                  __..---..__
__..-'            '--.._                      _..--'           '-..__
   .        .            '---..__      __..---'            .           .
         .                   .                 .                .`;

export default function ForestClearing() {
  return (
    <div className="clearing" aria-hidden="true">
      <div className="clearing-firs">
        <pre>{leftFirs}</pre>
        <pre>{rightFirs}</pre>
      </div>

      <pre className="clearing-snowbank">{snowbank}</pre>
    </div>
  );
}
