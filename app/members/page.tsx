import Image from 'next/image';
import { getMembersList } from '@/app/_libs/microcms';
import styles from './page.module.css';
import ButtonLink from '@/app/_components/ButtonLink';

type Props = {
  searchParams: Promise<{
    dk: string;
  }>;
};

export default async function Page(props: Props) {
  const searchParams = await props.searchParams;
  const data = await getMembersList({
    draftKey: searchParams.dk,
  });
  return (
    <div className={styles.container}>
      {data.contents.length === 0 ? (
        <p className={styles.empty}>メンバーが登録されていません。</p>
      ) : (
        <ul>
          {data.contents.map((member) => (
            <li key={member.id} className={styles.list}>
              <Image
                src={member.image?.url as string}
                alt=""
                width={member.image?.width}
                height={member.image?.height}
                className={styles.image}
              />
              <dl>
                <dd className={styles.position}>{member.position}</dd>
                <dt className={styles.name}>{member.name}</dt>
                <dt className={styles.eng_name}>{member.eng_name}</dt>
                <dd className={styles.profile}>{member.profile}</dd>
                <dt className={styles.about_title}>{member.about_title}</dt>
                <dd className={styles.about}>{member.about}</dd>
              </dl>
            </li>
          ))}
        </ul>
      )}
      <div className={styles.footer}>
        <h2 className={styles.message}>We are hiring</h2>
        <p>私たちは共にチャレンジする仲間を募集しています。</p>
        <ButtonLink href="">採用情報へ</ButtonLink>
      </div>
    </div>
  );
}
